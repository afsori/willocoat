// Webhook bot Telegram: POST /api/telegram
// Telegram mengirim setiap pesan masuk ke sini, lalu bot membalas dari knowledge base.
// Env yang dibutuhkan: TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET.
import { answer } from "../lib/bot.mjs";
import { KONTAK } from "../lib/knowledge.mjs";

const WELCOME =
  "Halo Kak! 👋 Saya Willo, asisten otomatis Willocoat — produsen cat tembok racikan di Kemiling, Bandar Lampung.\n\n" +
  "Silakan tanya apa saja, misalnya:\n" +
  "• Harga cat per kelas\n" +
  "• Butuh berapa kg untuk dinding 40 m²?\n" +
  "• Pilihan warna yang tersedia\n" +
  "• Jasa upgrade cat lama / maklon\n\n" +
  `Untuk pesan & konfirmasi harga final: https://wa.me/${KONTAK.waAdmin}`;

async function tg(method, payload) {
  const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.error(`[telegram] ${method} gagal: ${res.status} ${await res.text()}`);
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

  if (text.startsWith("/start") || text.startsWith("/help")) {
    await tg("sendMessage", { chat_id: chatId, text: WELCOME, disable_web_page_preview: true });
    return new Response("ok");
  }

  await tg("sendChatAction", { chat_id: chatId, action: "typing" });
  const { reply } = answer([{ role: "user", content: text }]);
  await tg("sendMessage", {
    chat_id: chatId,
    text: reply,
    reply_to_message_id: msg.message_id,
    disable_web_page_preview: true,
  });

  return new Response("ok");
};

export const config = { path: "/api/telegram" };
