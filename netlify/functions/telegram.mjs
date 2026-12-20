// Webhook bot Telegram: POST /api/telegram
// Telegram mengirim setiap pesan masuk ke sini, lalu bot membalas dari knowledge base
// yang sama dengan chatbot website (diambil dari index.html saat build).
// Env yang dibutuhkan: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET.
import { jawab } from "../lib/bot.mjs";

const TG_MAX = 4000; // batas Telegram 4096 karakter per pesan

async function tg(method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.error(`[telegram] ${method} gagal: ${res.status} ${await res.text()}`);
}

/** Pecah teks panjang (mis. daftar 30 topik) per baris agar muat di batas Telegram. */
function pecahPesan(text) {
  const bagian = [];
  let cur = "";
  for (const line of text.split("\n")) {
    if (cur && cur.length + line.length + 1 > TG_MAX) {
      bagian.push(cur);
      cur = "";
    }
    cur += (cur ? "\n" : "") + line;
  }
  if (cur) bagian.push(cur);
  return bagian;
}

export default async (req) => {
  if (req.method !== "POST") return new Response("ok");

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!secret || req.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.error("[telegram] TELEGRAM_BOT_TOKEN belum diset");
    return new Response("ok");
  }

  let update;
  try {
    update = await req.json();
  } catch {
    return new Response("ok");
  }

  const msg = update?.message;
  const chatId = msg?.chat?.id;
  const text = typeof msg?.text === "string" ? msg.text.trim() : "";
  // Selalu balas 200 agar Telegram tidak mengirim ulang update yang sama.
  if (!chatId) return new Response("ok");

  if (!text) {
    await tg("sendMessage", { chat_id: chatId, text: "Maaf Kak, saat ini saya hanya bisa membaca pesan teks 🙏" });
    return new Response("ok");
  }

  const bagian = pecahPesan(jawab(text));
  for (const [i, isi] of bagian.entries()) {
    await tg("sendMessage", {
      chat_id: chatId,
      text: isi,
      disable_web_page_preview: true,
      ...(i === 0 ? { reply_to_message_id: msg.message_id } : {}),
    });
  }

  return new Response("ok");
};

export const config = { path: "/api/telegram" };
