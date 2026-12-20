# Chatbot Willocoat (Website + Telegram) — 100% Gratis

Pembeli bisa bertanya lewat **chatbot di website** (tombol 🤖 di pojok kanan bawah) atau lewat **bot Telegram [@willocoat_bot](https://t.me/willocoat_bot)**. Keduanya menjawab otomatis dari **knowledge base yang sama**, tanpa admin dan tanpa layanan AI berbayar.

```
index.html  (SATU-SATUNYA SUMBER DATA)
  ├─ CHATBOT_DB (30 Q&A), DAFTAR_WARNA (45 warna), dataKelas, DEFAULT_KONFIG
  │
  ├──► Chatbot website (berjalan langsung di browser)
  │
  └──► scripts/sync-kb.mjs  (otomatis saat Netlify build)
         └──► netlify/lib/kb-data.mjs ──► netlify/lib/bot.mjs ──► /api/telegram ──► @willocoat_bot
```

## Mengubah jawaban, harga, atau warna
Cukup edit **`index.html`** (`CHATBOT_DB`, `DAFTAR_WARNA`, `dataKelas`, atau `DEFAULT_KONFIG`), lalu commit & push.
Saat deploy, Netlify menjalankan `node scripts/sync-kb.mjs` sehingga bot Telegram ikut ter-update. Tidak perlu mengedit file lain.

Untuk menguji di komputer sendiri: `npm run sync-kb`. Bila format data di `index.html` rusak, script ini gagal dan deploy dibatalkan, jadi bot lama tetap aman.

## Yang bisa dijawab bot Telegram
- **30 topik Q&A** dengan pencocokan kata kunci yang sama seperti chatbot website. Ketik `/topik` untuk daftar lengkap, atau kode topik (mis. `WC-12`).
- **Hitung otomatis**: "dinding 160 m2" → 20 kg, estimasi biaya 3 kelas, status batching, ongkir, dan DP (sama dengan kalkulator website). "harga 10 kg" → estimasi biaya.
- **Warna**: nama warna ("biru royal") atau rumpun ("warna ungu") dari 45 warna katalog.
- Sapaan, terima kasih, dan pertanyaan yang tidak dikenali → diarahkan ke `/topik` dan Admin WhatsApp.

## Struktur file

| File | Fungsi |
|---|---|
| `index.html` | Website + chatbot website + **sumber data** knowledge base. |
| `scripts/sync-kb.mjs` | Menyalin data dari `index.html` ke `kb-data.mjs` (dijalankan saat build). |
| `netlify/lib/kb-data.mjs` | Hasil sinkron otomatis — **jangan diedit manual**. |
| `netlify/lib/bot.mjs` | Mesin jawab bot Telegram. |
| `netlify/functions/telegram.mjs` | Webhook bot Telegram `/api/telegram`. |

## Setup bot Telegram (sudah dilakukan)
1. Bot dibuat di @BotFather → `@willocoat_bot`.
2. Netlify → Environment variables: `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_WEBHOOK_SECRET`.
3. Webhook didaftarkan sekali:
   ```bash
   curl "https://api.telegram.org/bot<TOKEN>/setWebhook" \
     -d "url=https://willocoat.netlify.app/api/telegram" \
     -d "secret_token=<SECRET>"
   ```
   Cek status: `curl "https://api.telegram.org/bot<TOKEN>/getWebhookInfo"`

Jika token bot diganti (`/revoke` di BotFather), perbarui `TELEGRAM_BOT_TOKEN` di Netlify, deploy ulang, lalu jalankan `setWebhook` lagi.

## Uji lokal
```bash
npm run sync-kb
npx netlify-cli dev      # buka http://localhost:8888
```
