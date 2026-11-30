import { Resend } from "resend";

export const runtime = "nodejs";

const MAX_LEN = { names: 120, place: 200, message: 4000 };

// Anti-spam best-effort par IP : une fenêtre glissante en mémoire.
// Suffisant en complément du honeypot + reCAPTCHA ; pas une garantie
// multi-instance (Vercel peut router vers plusieurs instances).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  if (hits.size > 5000) hits.clear(); // garde-fou mémoire
  return timestamps.length > MAX_PER_WINDOW;
}

function json(body, status = 200) {
  return Response.json(body, { status });
}

const RECAPTCHA_MIN_SCORE = 0.5;

async function verifyRecaptcha(token, ip) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return process.env.NODE_ENV !== "production";
  if (!token) return false;

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token, remoteip: ip ?? "" }),
  });
  const data = await res.json();
  return data.success === true && data.action === "contact" && data.score >= RECAPTCHA_MIN_SCORE;
}

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return json({ error: "Trop de demandes. Réessayez plus tard." }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Requête invalide." }, 400);
  }

  const { names, date, place, message, website, recaptchaToken } = body ?? {};

  // Honeypot : champ invisible pour les humains, rempli par la plupart des bots.
  if (typeof website === "string" && website.trim() !== "") {
    return json({ ok: true }); // réponse neutre, on ne traite rien
  }

  if (!(await verifyRecaptcha(recaptchaToken, ip))) {
    return json({ error: "Vérification anti-robot échouée." }, 403);
  }

  if (typeof names !== "string" || names.trim().length < 2) {
    return json({ error: "Le champ Prénoms est requis." }, 400);
  }
  if (names.length > MAX_LEN.names || (place?.length ?? 0) > MAX_LEN.place || (message?.length ?? 0) > MAX_LEN.message) {
    return json({ error: "Un champ dépasse la longueur autorisée." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL?.split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to?.length || !from) {
    return json({ error: "Service d'envoi non configuré." }, 503);
  }

  const resend = new Resend(apiKey);
  const escape = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const { error } = await resend.emails.send({
    from,
    to,
    subject: `Nouvelle demande de contact — ${names}`,
    html: `
      <p><strong>Prénoms :</strong> ${escape(names)}</p>
      <p><strong>Date du mariage :</strong> ${escape(date) || "—"}</p>
      <p><strong>Lieu envisagé :</strong> ${escape(place) || "—"}</p>
      <p><strong>Message :</strong><br>${escape(message).replace(/\n/g, "<br>") || "—"}</p>
    `,
  });

  if (error) {
    return json({ error: "Échec de l'envoi. Réessayez plus tard." }, 502);
  }

  return json({ ok: true }, 201);
}
