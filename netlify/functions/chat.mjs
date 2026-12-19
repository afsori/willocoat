// Endpoint live chat website: POST /api/chat  { messages: [{role, content}, ...] }
import { answer } from "../lib/bot.mjs";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let body;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Body harus JSON" }, 400);
  }

  const result = answer(body?.messages);
  return json(result);
};

export const config = { path: "/api/chat" };
