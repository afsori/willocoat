// ============================================================================
// MESIN JAWAB BOT TELEGRAM (GRATIS, TANPA AI BERBAYAR)
// Data diambil dari kb-data.mjs, yang dibuat otomatis dari index.html
// (CHATBOT_DB 30 Q&A, 45 warna, 3 kelas harga, rumus 1 kg = 8 m²).
// Urutan: sapaan → hitung m²/kg → nama warna → pencarian Q&A (sama dengan
// chatbot website) → jawaban cadangan.
// ============================================================================
import KB from "./kb-data.mjs";

export const WA_LINK = `https://wa.me/${KB.kontak.waAdmin}`;
const MAX_KG = 1000; // kapasitas produksi 1 ton/bulan

const rupiah = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const hasWord = (text, word) => new RegExp(`(^|[^a-z0-9])${escapeRe(word)}($|[^a-z0-9])`).test(text);
const parseNumber = (s) => Number(s.replace(/\./g, "").replace(",", "."));

const FOOTER_WA = `\n\n💬 Lanjut chat Admin WA: ${WA_LINK}`;

export const SAPAAN =
  "Halo Kak! 👋 Saya Asisten Willocoat 24 Jam — produsen cat tembok & pelapis water-based di Kemiling, Bandar Lampung.\n\n" +
  "Saya bisa jawab seputar 3 kelas harga, min. order 20 kg / batching, ongkir & GoShop, tarif jasa upgrade, bahan siap mix Rp100rb/kg, maklon 200 kg, DP/QRIS, 45 warna, hingga teknis pengecatan.\n\n" +
  "Contoh pertanyaan:\n• harga cat\n• dinding 160 m2\n• ongkir\n• warna biru\n\n" +
  "Ketik /topik untuk melihat 30 topik lengkap." +
  FOOTER_WA;

// ----------------------------------------------------------------------------
// Kalkulator (sama dengan kalkulator website)
// ----------------------------------------------------------------------------
function infoOperasional(kg) {
  const baris = [];
  if (kg >= 20) {
    baris.push("✅ Non-Batching (≥20 kg): langsung diracik 1–2 jam di Kemiling.");
    baris.push(kg <= 500 ? "🚚 Gratis ongkir Bandar Lampung (rute khusus langsung)." : "🚚 Order >500 kg dikirim 2× kirim di Bandar Lampung.");
  } else if (kg >= 5) {
    baris.push("⏳ Batching / Pre-Order (5–19 kg): menunggu akumulasi pesanan lain hingga genap 20 kg.");
    baris.push("🚚 Gratis ongkir searah rute Bandar Lampung (atau ambil sendiri lebih cepat).");
  } else {
    baris.push("⏳ Batching / Pre-Order (<5 kg): menunggu akumulasi pesanan lain hingga genap 20 kg.");
    baris.push("📍 <5 kg: sangat disarankan ambil sendiri di Kemiling atau via GoShop.");
  }
  baris.push(
    kg >= 100
      ? "💳 Wajib DP (≥100 kg). Bayar via Transfer Bank / QRIS / Tunai."
      : "💳 Lokal Bandar Lampung bisa COD (Tunai), Transfer, atau QRIS."
  );
  return baris.join("\n");
}

function hasilHitung(kg, pembuka) {
  if (kg > MAX_KG) {
    return `${pembuka}\n\nKebutuhan ${kg} kg melebihi kapasitas produksi 1 ton/bulan. Silakan diskusikan jadwal produksinya dengan Admin.`;
  }
  const harga = KB.kelas.map((k) => `• ${k.nama}: ${rupiah(kg * k.min)} – ${rupiah(kg * k.max)}`).join("\n");
  return `${pembuka}\n\nEstimasi biaya ${kg} kg:\n${harga}\n\n${infoOperasional(kg)}\n\nHarga final dikonfirmasi via WhatsApp sesuai warna & formula.`;
}

function jawabHitung(q) {
  const luas = q.match(/(\d+(?:[.,]\d+)?)\s*(m2|m²|meter persegi|meter|mtr)(?![a-z])/);
  if (luas) {
    const m2 = parseNumber(luas[1]);
    if (m2 > 0) {
      const kg = Math.ceil(m2 / KB.m2PerKg);
      return hasilHitung(kg, `Untuk dinding ±${m2} m² dibutuhkan sekitar ${kg} kg cat (rumus 1 kg ≈ ${KB.m2PerKg} m², bisa untuk 2–3 lapis).`);
    }
  }
  // Angka kg dihitung hanya bila menanyakan harga/biaya, dan bukan pertanyaan aturan
  // (mis. "ongkir di bawah 5 kg" tetap dijawab dari topik ongkir, sama seperti website).
  const berat = q.match(/(\d+(?:[.,]\d+)?)\s*(kg|kilo|kilogram)(?![a-z])/);
  const niatHitung = /(harga|biaya|estimasi|total|berapa|hitung|habis)/.test(q);
  const topikLain = /(ongkir|kirim|pengiriman|antar|dp|bayar|minimal|minimum|batching|maklon|mix|upgrade|luar kota)/.test(q);
  if (berat && niatHitung && !topikLain) {
    const kg = Math.ceil(parseNumber(berat[1]));
    if (kg > 0) {
      return hasilHitung(kg, `${kg} kg cat cukup untuk ±${kg * KB.m2PerKg} m² dinding (2–3 lapis).`);
    }
  }
  return null;
}

// ----------------------------------------------------------------------------
// Warna (45 warna dari index.html)
// ----------------------------------------------------------------------------
const namaPolos = (nama) => nama.toLowerCase().replace(/\s*\(.*?\)\s*/g, "").trim();
const RUMPUN = [...new Set(KB.warna.map((w) => namaPolos(w.nama).split(" ")[0]))];

function jawabWarna(q) {
  const persis = KB.warna.find((w) => q.includes(namaPolos(w.nama)));
  if (persis) {
    return `Warna ${persis.nama} • ${persis.hex} tersedia di katalog, kategori ${persis.kat}. Coba pratinjaunya di Kalkulator & Simulasi website: https://willocoat.netlify.app/#kalkulator`;
  }
  const kata = q.split(/\s+/);
  const rumpun = RUMPUN.find((r) => hasWord(q, r));
  if (rumpun && (hasWord(q, "warna") || kata.length <= 3)) {
    const daftar = KB.warna.filter((w) => namaPolos(w.nama).split(" ")[0] === rumpun).map((w) => w.nama);
    return `Pilihan warna ${rumpun}: ${daftar.join(", ")}.\n\nBisa juga warna custom (kode HEX) atau kirim foto contoh warna via WA untuk diracikkan.`;
  }
  return null;
}

// ----------------------------------------------------------------------------
// Pencarian Q&A — sama dengan searchChatbot() di chatbot website
// ----------------------------------------------------------------------------
function cariQna(query) {
  const clean = query.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);
  let best = null;
  let bestScore = 0;

  for (const item of KB.qna) {
    let score = 0;
    const qLower = item.pertanyaan.toLowerCase();
    const aLower = item.jawaban.toLowerCase();
    for (const kw of item.keywords) {
      if (clean.includes(kw)) score += kw.includes(" ") ? 5 : 3;
    }
    for (const tk of tokens) {
      if (qLower.includes(tk)) score += 2;
      if (aLower.includes(tk)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore >= 3 ? best : null;
}

const formatQna = (item) => `📌 ${item.id} • ${item.kategori}\n${item.pertanyaan}\n\n${item.jawaban}${FOOTER_WA}`;

export function daftarTopik() {
  const kategori = [...new Set(KB.qna.map((x) => x.kategori))];
  const isi = kategori
    .map((kat) => `${kat}:\n` + KB.qna.filter((x) => x.kategori === kat).map((x) => `${x.id} — ${x.pertanyaan}`).join("\n"))
    .join("\n\n");
  return `📚 ${KB.qna.length} Topik Willocoat\n\n${isi}\n\nKetik kode topiknya (misal: WC-12) atau tulis pertanyaan Anda.`;
}

/** Jawab satu pesan dari pembeli. */
export function jawab(text) {
  const q = String(text || "").toLowerCase().replace(/\s+/g, " ").trim().slice(0, 1000);
  if (!q) return SAPAAN;

  if (/^\/(topik|topic|menu)\b/.test(q)) return daftarTopik();

  const kode = q.match(/^wc[\s-]?(\d{1,2})$/);
  if (kode) {
    const item = KB.qna.find((x) => x.id === `WC-${kode[1].padStart(2, "0")}`);
    if (item) return formatQna(item);
  }

  if (/^(\/start|\/help|halo+|hal+o|hai+|hi+|hello|hey|p|pagi|siang|sore|malam|selamat (pagi|siang|sore|malam)|assalamu.?alaikum|permisi|min|admin)[\s!.,?]*$/.test(q)) {
    return SAPAAN;
  }
  if (/(terima ?kasih|makasih|thanks|thank you|\btq\b|thx)/.test(q)) {
    return "Sama-sama, Kak! 😊 Kalau ada pertanyaan lain, tanya saja ya." + FOOTER_WA;
  }

  const hitung = jawabHitung(q);
  if (hitung) return hitung + FOOTER_WA;

  const warna = jawabWarna(q);
  if (warna) return warna + FOOTER_WA;

  const item = cariQna(q);
  if (item) return formatQna(item);

  return (
    `Maaf, saya belum menemukan jawaban pasti untuk "${String(text).trim().slice(0, 100)}". 🙏\n\n` +
    "Ketik /topik untuk melihat 30 topik yang bisa saya jawab, atau langsung tanyakan ke Admin WA kami." +
    FOOTER_WA
  );
}
