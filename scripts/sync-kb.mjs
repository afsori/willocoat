// ============================================================================
// SINKRON KNOWLEDGE BASE: index.html -> netlify/lib/kb-data.mjs
// index.html adalah satu-satunya sumber data (CHATBOT_DB 30 Q&A, DAFTAR_WARNA,
// dataKelas, DEFAULT_KONFIG). Script ini menyalinnya untuk bot Telegram.
// Dijalankan otomatis oleh Netlify saat build (lihat netlify.toml) dan bisa
// dijalankan manual: npm run sync-kb
// ============================================================================
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(path.join(root, "index.html"), "utf8");

/** Ambil literal array/objek JS setelah `const <name> =` dengan menghitung kurung (mengabaikan isi string). */
function extractLiteral(name) {
  const marker = new RegExp(`const\\s+${name}\\s*=\\s*`);
  const m = marker.exec(html);
  if (!m) throw new Error(`"const ${name}" tidak ditemukan di index.html`);
  const start = m.index + m[0].length;
  const open = html[start];
  const close = open === "[" ? "]" : open === "{" ? "}" : null;
  if (!close) throw new Error(`"${name}" bukan array/objek literal`);

  let depth = 0;
  let quote = null;
  for (let i = start; i < html.length; i++) {
    const c = html[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") quote = c;
    else if (c === open) depth++;
    else if (c === close && --depth === 0) {
      const src = html.slice(start, i + 1);
      // Data literal milik sendiri (bukan input pengguna); dievaluasi hanya saat build.
      return new Function(`return (${src});`)();
    }
  }
  throw new Error(`Kurung penutup "${name}" tidak ditemukan`);
}

const konfig = extractLiteral("DEFAULT_KONFIG");
const warna = extractLiteral("DAFTAR_WARNA");
const qna = extractLiteral("CHATBOT_DB");
const kelas = extractLiteral("dataKelas");

const divisor = /Math\.ceil\(nilai\s*\/\s*(\d+(?:\.\d+)?)\)/.exec(html);
if (!divisor) throw new Error("Rumus kalkulator (Math.ceil(nilai / N)) tidak ditemukan di index.html");

// Validasi minimum agar data rusak tidak ikut ter-deploy.
if (!/^\d{9,15}$/.test(String(konfig.waAdmin))) throw new Error("DEFAULT_KONFIG.waAdmin tidak valid");
if (!Array.isArray(qna) || !qna.length || !qna.every((x) => x.id && x.jawaban && Array.isArray(x.keywords))) {
  throw new Error("CHATBOT_DB kosong atau formatnya berubah");
}
if (!Array.isArray(warna) || !warna.every((w) => w.nama && w.kat)) throw new Error("DAFTAR_WARNA formatnya berubah");
for (const k of ["ekonomis", "standar", "premium"]) {
  if (!kelas[k] || !(kelas[k].min > 0) || !(kelas[k].max >= kelas[k].min)) throw new Error(`dataKelas.${k} tidak valid`);
}

const data = {
  kontak: {
    waAdmin: String(konfig.waAdmin),
    facebook: konfig.linkFacebook,
    telegram: konfig.linkTelegram || "",
  },
  m2PerKg: Number(divisor[1]),
  kelas: Object.values(kelas).map(({ nama, min, max }) => ({ nama, min, max })),
  warna: warna.map(({ nama, hex, kat }) => ({ nama, hex, kat })),
  qna: qna.map(({ id, kategori, pertanyaan, keywords, jawaban }) => ({ id, kategori, pertanyaan, keywords, jawaban })),
};

const out = path.join(root, "netlify", "lib", "kb-data.mjs");
writeFileSync(
  out,
  "// FILE OTOMATIS — JANGAN DIEDIT MANUAL.\n" +
    "// Dibuat oleh scripts/sync-kb.mjs dari index.html. Ubah data di index.html lalu jalankan: npm run sync-kb\n" +
    `export default ${JSON.stringify(data, null, 2)};\n`
);

console.log(
  `[sync-kb] ${data.qna.length} Q&A, ${data.warna.length} warna, ${data.kelas.length} kelas, 1 kg = ${data.m2PerKg} m² -> ${path.relative(root, out)}`
);
