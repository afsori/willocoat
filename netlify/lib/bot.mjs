// ============================================================================
// MESIN JAWAB OTOMATIS (GRATIS, TANPA AI BERBAYAR)
// Mencocokkan pertanyaan dengan knowledge base: hitungan m²/kg, nama warna,
// lalu kata kunci FAQ. Dipakai oleh live chat website dan bot Telegram.
// ============================================================================
import { FAQ, KELAS, WARNA, WA_LINK, M2_PER_KG, MAX_KG } from "./knowledge.mjs";

const rupiah = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const FOOTER = `\n\nUntuk pesan atau konfirmasi harga final, hubungi Admin WhatsApp: ${WA_LINK}`;

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Cocokkan kata kunci sebagai kata utuh (agar "jam" tidak cocok dengan "jamur").
const hasWord = (text, key) => new RegExp(`(^|[^a-z0-9])${escapeRe(key)}($|[^a-z0-9])`).test(text);

function parseNumber(s) {
  return Number(s.replace(/\./g, "").replace(",", "."));
}

function estimasiBiaya(kg) {
  return KELAS.map((k) => `• ${k.nama}: ${rupiah(kg * k.min)} – ${rupiah(kg * k.max)}`).join("\n");
}

function jawabLuas(q) {
  const m = q.match(/(\d+(?:[.,]\d+)?)\s*(m2|m²|meter persegi|meter|mtr)(?![a-z])/);
  if (!m) return null;
  const luas = parseNumber(m[1]);
  if (!(luas > 0)) return null;
  const kg = Math.max(1, Math.ceil(luas / M2_PER_KG));
  if (kg > MAX_KG) {
    return `Untuk ±${luas} m² dibutuhkan sekitar ${kg} kg, melebihi batas 1 ton per pesanan. Kebutuhan sebesar ini sebaiknya lewat skema proyek/maklon; silakan diskusikan dengan Admin.`;
  }
  return (
    `Untuk dinding ±${luas} m² (2 lapis) dibutuhkan sekitar ${kg} kg cat (asumsi 1 kg untuk ±${M2_PER_KG} m²).\n\n` +
    `Estimasi biaya ${kg} kg:\n${estimasiBiaya(kg)}`
  );
}

function jawabKg(q) {
  const m = q.match(/(\d+(?:[.,]\d+)?)\s*(kg|kilo|kilogram)(?![a-z])/);
  if (!m) return null;
  const kg = parseNumber(m[1]);
  if (!(kg > 0)) return null;
  if (kg > MAX_KG) {
    return `Pesanan ${kg} kg melebihi batas 1 ton per pesanan. Untuk volume besar, silakan bahas skema proyek/maklon dengan Admin.`;
  }
  return (
    `Estimasi biaya ${kg} kg cat (cukup untuk ±${Math.round(kg * M2_PER_KG)} m² dinding, 2 lapis):\n${estimasiBiaya(kg)}`
  );
}

function jawabWarna(q) {
  // Nama warna spesifik, mis. "abu semen"
  for (const [kat, list] of Object.entries(WARNA)) {
    const nama = list.find((w) => q.includes(w.toLowerCase()));
    if (nama) {
      return `Warna ${nama} tersedia (kategori ${kat}). Pratinjaunya bisa dicoba di bagian "Warna & Simulasi" website, lalu kirim pilihan Anda ke Admin.`;
    }
  }
  // Nama kategori/rumpun warna, mis. "warna hijau apa saja"
  const rumpun = { putih: "Putih & Netral", krem: "Krem & Earth Tone", cokelat: "Krem & Earth Tone", coklat: "Krem & Earth Tone", abu: "Abu Minimalis", hijau: "Hijau Alam", biru: "Biru Sejuk", kuning: "Aksen Hangat", merah: "Aksen Hangat", oranye: "Aksen Hangat", orange: "Aksen Hangat" };
  for (const [kata, kat] of Object.entries(rumpun)) {
    if (hasWord(q, kata)) {
      return `Pilihan ${kat}: ${WARNA[kat].join(", ")}. Bisa juga warna custom bebas.`;
    }
  }
  return null;
}

function daftarWarna() {
  const baris = Object.entries(WARNA).map(([kat, list]) => `• ${kat}: ${list.join(", ")}`);
  return `Tersedia 28 warna + warna custom bebas:\n${baris.join("\n")}\n\nCoba pratinjaunya di bagian "Warna & Simulasi" website.`;
}

export const SAPAAN =
  "Halo Kak! 👋 Saya Willo, asisten otomatis Willocoat. Saya bisa bantu info:\n" +
  "• Harga per kelas\n• Hitung kebutuhan cat (tulis mis. \"dinding 30 m2\")\n• 28 pilihan warna\n" +
  "• Jasa upgrade cat lama & maklon\n• Cara pesan, bayar, dan pengiriman\n\nMau tanya apa?";

/** Jawab satu pertanyaan dari knowledge base. */
export function jawab(text) {
  const q = String(text || "").toLowerCase().replace(/\s+/g, " ").trim();
  if (!q) return SAPAAN;

  if (/^(\/start|\/help|halo+|hal+o|hai+|hi+|hello|hey|p|pagi|siang|sore|malam|selamat (pagi|siang|sore|malam)|assalamu.?alaikum|permisi|min|admin)[\s!.,?]*$/.test(q)) {
    return SAPAAN;
  }
  if (/(terima ?kasih|makasih|thanks|thank you|tq|thx)/.test(q)) {
    return "Sama-sama, Kak! 😊 Kalau ada pertanyaan lain, tanya saja ya." + FOOTER;
  }

  const hitung = jawabLuas(q) || jawabKg(q);
  if (hitung) return hitung + FOOTER;

  const warna = jawabWarna(q);
  if (warna) return warna + FOOTER;

  const cocok = FAQ.map((item) => ({ item, skor: item.keys.filter((k) => hasWord(q, k)).length }))
    .filter((x) => x.skor > 0)
    .sort((a, b) => b.skor - a.skor)
    .slice(0, 2)
    .map(({ item }) => (item.topik === "warna" ? daftarWarna() : item.answer));

  if (cocok.length) return cocok.join("\n\n") + FOOTER;

  return (
    "Maaf Kak, saya belum menemukan jawaban untuk pertanyaan itu. 🙏\n" +
    "Coba tanyakan soal harga, hitung kebutuhan cat, warna, jasa upgrade, maklon, pembayaran, atau pengiriman." +
    `\n\nAtau langsung hubungi Admin WhatsApp: ${WA_LINK}`
  );
}

/** Ambil pesan user terakhir dari riwayat chat lalu jawab. */
export function answer(history) {
  const list = Array.isArray(history) ? history : [];
  const last = [...list].reverse().find((m) => m && m.role === "user");
  const text = last ? String(last.content ?? "").slice(0, 1000) : "";
  return { reply: jawab(text), source: "kb" };
}
