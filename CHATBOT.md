# Live Chat Otomatis Willocoat (Website + Telegram) — 100% Gratis

Pembeli bisa bertanya lewat **live chat di website** (tombol "Tanya Willo") atau lewat **bot Telegram**. Keduanya dijawab otomatis dari **knowledge base** tanpa admin dan tanpa layanan AI berbayar.

```
Website (widget chat) ──POST /api/chat──────┐
                                            ├──► netlify/lib/bot.mjs ──► netlify/lib/knowledge.mjs
Telegram ──webhook POST /api/telegram ──────┘
```

Yang bisa dijawab bot:
- **Hitung otomatis**: "dinding 30 m2" → kebutuhan kg + estimasi biaya 3 kelas; "harga 10 kg" → estimasi biaya.
- **Warna**: nama warna spesifik ("abu semen") atau rumpun ("warna hijau apa saja").
- **FAQ**: harga, eceran, upgrade cat, maklon, pembayaran/COD, pengiriman, jam buka, kemasan, cara pesan, profil, kualitas.
- Sapaan & terima kasih. Pertanyaan yang tidak dikenali diarahkan ke Admin WhatsApp.

## Struktur file

| File | Fungsi |
|---|---|
| `netlify/lib/knowledge.mjs` | **Knowledge base**: kontak, harga kelas, daftar warna, dan daftar FAQ (kata kunci + jawaban). |
| `netlify/lib/bot.mjs` | Mesin jawab: hitungan m²/kg, pencocokan warna, lalu pencocokan kata kunci FAQ. |
| `netlify/functions/chat.mjs` | Endpoint live chat website `/api/chat`. |
| `netlify/functions/telegram.mjs` | Webhook bot Telegram `/api/telegram`. |
| `index.html` | Widget chat (CSS bagian 11, HTML sebelum tombol WA, JS `initLiveChat` di akhir). |

## Menambah / mengubah jawaban
Buka `netlify/lib/knowledge.mjs`, lalu di array `FAQ` salin satu entri:
```js
{
  topik: "garansi",
  keys: ["garansi", "retur", "komplain"],   // kata kunci huruf kecil
  answer: "Jawaban yang ingin ditampilkan.",
},
```
Commit & push, Netlify akan deploy ulang otomatis.

## Setup (sekali saja)

### 1. Deploy lewat Git (bukan drag-and-drop)
Netlify Functions hanya ikut ter-deploy bila situs di-deploy dari repo Git (GitHub/GitLab) atau `netlify deploy`. Hubungkan repo di **Netlify → Site configuration → Build & deploy → Link repository**. Paket gratis Netlify (125 ribu pemanggilan function/bulan) sudah cukup.

### 2. Bot Telegram (gratis)
1. Di Telegram, chat **@BotFather** → `/newbot` → beri nama (mis. `Willocoat Asisten`) dan username (mis. `WillocoatBot`). Simpan **token**-nya.
2. Netlify → **Site configuration → Environment variables**, tambah:
   - `TELEGRAM_BOT_TOKEN` = token dari BotFather
   - `TELEGRAM_WEBHOOK_SECRET` = teks acak buatan sendiri (huruf/angka, mis. `willo2026rahasiaXYZ`)
3. **Deploy ulang** (Deploys → Trigger deploy).
4. Daftarkan webhook sekali (ganti `<TOKEN>` dan `<SECRET>`):
   ```bash
   curl "https://api.telegram.org/bot<TOKEN>/setWebhook" \
     -d "url=https://willocoat.netlify.app/api/telegram" \
     -d "secret_token=<SECRET>"
   ```
   Cek: `curl "https://api.telegram.org/bot<TOKEN>/getWebhookInfo"`
5. Ubah `linkTelegramBot` di `index.html` (objek `KONFIG`) ke `https://t.me/<username_bot_anda>`.

## Uji lokal
```bash
npx netlify-cli dev      # buka http://localhost:8888
```
