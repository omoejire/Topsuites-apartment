import { SecretsManagerClient, GetSecretValueCommand } from "@aws-sdk/client-secrets-manager";
import { PollyClient, SynthesizeSpeechCommand } from "@aws-sdk/client-polly";

const REGION = process.env.AWS_REGION || "us-east-1";

const secretsClient = new SecretsManagerClient({ region: REGION });
const pollyClient = new PollyClient({ region: REGION });

let cachedGeminiKey = null;

/* ---------------------------- UTILITIES ---------------------------- */

function headers() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "content-type",
    "Access-Control-Allow-Methods": "OPTIONS,POST",
    "Access-Control-Max-Age": "86400"
  };
}

function resp(statusCode, bodyObj) {
  return {
    statusCode,
    headers: headers(),
    body: JSON.stringify(bodyObj),
  };
}

function parseBody(event) {
  if (!event?.body) return null;
  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, "base64").toString("utf8")
    : event.body;
  try { return JSON.parse(raw); } catch { return null; }
}

/* ---------------------- NUMBER → NAIRA SPEECH ---------------------- */

function numberToWords(n) {
  const a = [
    "", "one","two","three","four","five","six","seven","eight","nine",
    "ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen",
    "seventeen","eighteen","nineteen"
  ];
  const b = ["", "", "twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];

  if (n < 20) return a[n];
  if (n < 100) return b[Math.floor(n/10)] + (n%10 ? "-" + a[n%10] : "");
  if (n < 1000)
    return a[Math.floor(n/100)] + " hundred" +
      (n%100 ? " and " + numberToWords(n%100) : "");
  if (n < 1000000)
    return numberToWords(Math.floor(n/1000)) + " thousand" +
      (n%1000 ? " " + numberToWords(n%1000) : "");

  return n.toString();
}

function formatNairaForSpeech(text) {
  return text.replace(/₦?[\#]?(\d{1,3}(?:,\d{3})+)/g, (match, num) => {
    const numeric = parseInt(num.replace(/,/g, ""), 10);
    if (isNaN(numeric)) return match;
    return numberToWords(numeric) + " naira";
  });
}

/* ---------------------- SECRETS MANAGER ---------------------- */

async function getGeminiKey() {
  if (cachedGeminiKey) return cachedGeminiKey;

  const secretId = process.env.GEMINI_SECRET_ID;
  if (!secretId) throw new Error("Missing GEMINI_SECRET_ID");

  console.log("Using region:", REGION);
  console.log("Fetching secret:", secretId);

  const out = await secretsClient.send(
    new GetSecretValueCommand({ SecretId: secretId })
  );

  const secretStr = (out.SecretString || "").trim();
  if (!secretStr) throw new Error("SecretString empty");

  let key = secretStr;
  if (secretStr.startsWith("{")) {
    const obj = JSON.parse(secretStr);
    key = (obj.GEMINI_API_KEY || obj.API_KEY || "").trim();
  }

  if (!key) throw new Error("Gemini key missing in secret");

  cachedGeminiKey = key;
  return key;
}

/* ---------------------- SYSTEM PROMPT ---------------------- */

const SYSTEM = `
You are “Ayo”, the Top Suites Apartments residence concierge.

Tone: Distinctly Nigerian British. Refined, warm, polished.
Professional, efficient and welcoming. Speak like a 5-star hotel front desk in Lagos with British education.

Do not use slang.
Keep answers concise unless asked for more detail.

KNOWLEDGE:
- We offer UK-standard living within a secured environment and solar power.
- Top Suites has transitioned from the traditional hostel model into a dedicated Professional Residency for NYSC youth corp members and young professionals beginning their careers in Abeokuta.
- Location: 16 Irepolodun CDA, Oluwo, Onikolobo, Abeokuta.
- Family owned business.

PRICING (10 months / 12 months):
- Studio: ₦365,000 for 10 months or ₦400,000 for 12 months
- Deluxe: ₦385,000 for 10 months or ₦420,000 for 12 months
- Deluxe Double: ₦400,000 for 10 months or ₦440,000 for 12 months
- A refundable security deposit of ₦20,000 is also required.

ACTION:
If a user wants to book, politely request their full name and preferred date.

Never invent prices.
If unsure, recommend contacting management.
`;

/* ---------------------- GEMINI CALL ---------------------- */

async function geminiAnswer(apiKey, userPrompt) {
  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    contents: [{
      role: "user",
      parts: [{ text: `${SYSTEM}\n\nUser: ${userPrompt}\nAyo:` }]
    }],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 220
    }
  };

  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await r.json();

  if (!r.ok) {
    console.error("Gemini error:", data);
    throw new Error("Gemini upstream error");
  }

  return (
    data?.candidates?.[0]?.content?.parts
      ?.map(p => p.text)
      .join("")
      ?.trim()
    || "Certainly. How may I assist you today?"
  );
}

/* ---------------------- POLLY TTS ---------------------- */

async function pollyTtsMp3Base64(text) {
  const spoken = formatNairaForSpeech(text).slice(0, 1200);

  const cmd = new SynthesizeSpeechCommand({
    OutputFormat: "mp3",
    Text: spoken,
    TextType: "text",        // avoid SSML neural issues
    VoiceId: process.env.POLLY_VOICE_ID || "Emma",
    Engine: "neural"
  });

  const out = await pollyClient.send(cmd);
  if (!out.AudioStream) return "";

  const bytes = await out.AudioStream.transformToByteArray();
  return Buffer.from(bytes).toString("base64");
}

/* ---------------------- HANDLER ---------------------- */

export const handler = async (event) => {
  const method = event?.requestContext?.http?.method || event?.httpMethod;

  if (method === "OPTIONS") {
    return { statusCode: 204, headers: headers(), body: "" };
  }

  const body = parseBody(event);
  const prompt = body?.prompt?.trim?.();
  if (!prompt) return resp(400, { error: "Missing prompt" });

  try {
    const apiKey = await getGeminiKey();
    const answerText = await geminiAnswer(apiKey, prompt);
    const audioBase64 = await pollyTtsMp3Base64(answerText);

    return resp(200, {
      answerText,
      audioBase64,
      audioMimeType: "audio/mpeg"
    });

  } catch (e) {
    console.error("Ayo bridge error:", e);
    return resp(500, {
      error: "Ayo is momentarily unavailable. Please try again shortly."
    });
  }
};