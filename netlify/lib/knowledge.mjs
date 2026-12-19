// ============================================================================
// KNOWLEDGE BASE WILLOCOAT
// Satu-satunya sumber jawaban bot (live chat website & Telegram). Gratis,
// tanpa layanan AI berbayar. Ubah data di sini bila harga, jam operasional,
// atau layanan berubah, lalu deploy ulang ke Netlify.
// ============================================================================

export const KONTAK = {
  waAdmin: "6285100581530",
  facebook: "https://www.facebook.com/share/18efw3Dpdm/",
  website: "https://willocoat.netlify.app/",
};

export const WA_LINK = `https://wa.me/${KONTAK.waAdmin}`;

// Harga per kg (Rupiah)
export const KELAS = [
  { nama: "Ekonomis", min: 23000, max: 35000 },
  { nama: "Standar (Favorit)", min: 40000, max: 65000 },
  { nama: "Premium/Khusus", min: 70000, max: 100000 },
];

// Asumsi praktis: 1 kg cat untuk ±8 m² (2 lapis)
export const M2_PER_KG = 8;
export const MAX_KG = 1000;

export const WARNA = {
  "Putih & Netral": ["Putih Bersih", "Putih Gading", "Putih Mutiara", "Putih Kapas", "Putih Salju"],
  "Krem & Earth Tone": ["Krem Hangat", "Krem Pasir", "Moka Lembut", "Kopi Susu", "Cokelat Tanah"],
  "Abu Minimalis": ["Abu Muda", "Abu Modern", "Abu Semen", "Abu Granit", "Abu Arang"],
  "Hijau Alam": ["Hijau Mint", "Hijau Sage", "Hijau Pandan", "Hijau Zaitun", "Hijau Hutan"],
  "Biru Sejuk": ["Biru Langit", "Biru Laut", "Biru Denim", "Biru Navy"],
  "Aksen Hangat": ["Kuning Mentega", "Persik Lembut", "Terakota", "Merah Bata"],
};

// ----------------------------------------------------------------------------
// FAQ: setiap entri punya kata kunci (huruf kecil) dan jawaban.
// Tambah entri baru cukup dengan menyalin pola di bawah.
// ----------------------------------------------------------------------------
export const FAQ = [
  {
    topik: "harga",
    keys: ["harga", "price", "biaya", "kelas", "murah", "mahal", "ekonomis", "standar", "premium", "katalog", "per kg", "perkilo", "per kilo"],
    answer:
      "Willocoat punya 3 kelas harga (per kg):\n" +
      "• Ekonomis: Rp23.000 – Rp35.000 → hemat untuk kos-kosan, gudang, perbaikan ringan\n" +
      "• Standar (Favorit): Rp40.000 – Rp65.000 → daya tutup kuat, cocok interior rumah\n" +
      "• Premium/Khusus: Rp70.000 – Rp100.000 → daya tutup maksimal, hasil halus, lebih awet\n" +
      "Harga final dikonfirmasi Admin sesuai formula racikan.",
  },
  {
    topik: "hitung",
    keys: ["m2", "m²", "meter", "luas", "hitung", "butuh", "kebutuhan", "berapa kg", "berapa kilo", "lapis"],
    answer:
      "Perkiraan praktis: 1 kg cat untuk ±8 m² dinding (2 lapis). Contoh: dinding 40 m² butuh ±5 kg.\n" +
      "Tulis saja luas dinding Anda, misalnya \"dinding 30 m2\", nanti saya hitungkan kg dan estimasi biayanya.",
  },
  {
    topik: "warna",
    keys: ["warna", "color", "custom", "pilihan warna", "palet"],
    answer: null, // dibangun otomatis dari daftar WARNA
  },
  {
    topik: "eceran",
    keys: ["eceran", "1 kg", "satu kilo", "sekilo", "minimal", "minimum", "sedikit"],
    answer:
      "Bisa beli eceran mulai 1 kg. Eceran mengikuti jadwal racikan pesanan lain (batching), sedangkan pesanan lebih besar diracik segar khusus untuk Anda (made-to-order). Maksimal 1.000 kg (1 ton) per pesanan.",
  },
  {
    topik: "upgrade",
    keys: ["upgrade", "modifikasi", "encer", "cat lama", "cat bawaan", "daya tutup lemah", "perbaiki cat", "cat sisa"],
    answer:
      "Ada Jasa Upgrade & Modifikasi Cat Bawaan: cat encer, daya tutup lemah, atau warna kurang pas bisa kami modifikasi agar lebih pekat dan layak pakai lagi.\n" +
      "Caranya: konsultasi dulu via WhatsApp, lalu kirim/antar stok catnya ke lokasi produksi di Kemiling.",
  },
  {
    topik: "maklon",
    keys: ["maklon", "white label", "white-label", "merek sendiri", "merk sendiri", "kontraktor", "b2b", "kemitraan", "kerja sama", "kerjasama", "reseller", "proyek", "ton"],
    answer:
      "Kemitraan Maklon / White-Label tersedia untuk merek cat sendiri atau pasokan proyek kontraktor. Cukup tentukan target kelas kualitas, warna, dan volume. Kapasitas produksi hingga 1 ton/bulan, langsung dari tangan pertama.",
  },
  {
    topik: "bayar",
    keys: ["bayar", "cod", "transfer", "pembayaran", "nota", "rekening", "dp"],
    answer:
      "Skemanya Pesan → Racik → Kirim → Bayar Setelah Diterima (wilayah Bandar Lampung & sekitarnya). Cek barang dulu, lalu bayar di tempat atau transfer, dan Anda menerima Nota Digital ACC. Nomor rekening diberikan langsung oleh Admin.",
  },
  {
    topik: "kirim",
    keys: ["kirim", "antar", "ongkir", "ongkos", "pengiriman", "lokasi", "alamat", "dimana", "di mana", "luar kota", "jauh"],
    answer:
      "Lokasi produksi di Kemiling, Bandar Lampung. Layanan antar untuk Bandar Lampung & sekitarnya. Untuk ongkir pasti atau pengiriman ke luar daerah, silakan tanyakan ke Admin WhatsApp.",
  },
  {
    topik: "jam",
    keys: ["jam", "buka", "tutup", "operasional", "minggu", "sabtu", "libur", "hari"],
    answer: "Jam operasional: Senin – Sabtu, 08.00 – 17.00 WIB. Hari Minggu libur. (Chat otomatis ini tetap aktif 24 jam.)",
  },
  {
    topik: "kemasan",
    keys: ["kemasan", "plastik", "ember", "kaleng", "packing", "bungkus"],
    answer:
      "Cat dikemas plastik tahan kimia per kg tanpa merek. Biaya ember/kaleng cetak dan iklan merek dipangkas, jadi anggaran Anda fokus ke kualitas isi cat dan harga lebih hemat.",
  },
  {
    topik: "pesan",
    keys: ["pesan", "order", "beli", "cara", "memesan", "proses"],
    answer:
      "Alur pesan 4 langkah:\n" +
      "1. Konsultasi & pesan via WhatsApp (kelas, warna, jumlah)\n" +
      "2. Cat diracik segar sesuai pesanan\n" +
      "3. Diantar dari Kemiling ke alamat Anda\n" +
      "4. Cek barang, bayar, lalu terima Nota Digital ACC",
  },
  {
    topik: "profil",
    keys: ["willocoat", "siapa", "tentang", "profil", "sejak", "berdiri", "legal", "izin", "asli", "terpercaya"],
    answer:
      "Willocoat adalah UKM Willocoat Beringin, produsen & peracik cat tembok rumahan sejak 2013 di Kemiling, Bandar Lampung (legalitas izin kelurahan). " +
      `Foto & video produk asli bisa dilihat di Facebook: ${KONTAK.facebook}`,
  },
  {
    topik: "kualitas",
    keys: ["kualitas", "bagus", "awet", "tahan", "daya tutup", "luar ruangan", "eksterior", "interior", "hujan", "jamur"],
    answer:
      "Kualitas mengikuti kelas yang dipilih: Ekonomis untuk kebutuhan hemat, Standar untuk interior rumah dengan daya tutup kuat, dan Premium untuk daya tutup maksimal, hasil halus, dan ketahanan lebih tinggi. Untuk kebutuhan khusus (misalnya dinding luar), konsultasikan spesifikasinya ke Admin agar formulanya disesuaikan.",
  },
];
