import { checkContact, toBackend } from "@/lib/contact";

/** Set API_URL to use another backend. Without it, a local site never writes to the live one. */
const API_URL =
  process.env.API_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://api.centahr.com/api"
    : "http://localhost:8000/api");

/** Passes a message from the contact page to the backend, which emails it to us. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const typed = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const { values, errors } = checkContact(typed);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });
  // People never see this box, so only a bot fills it in. Let it think it worked.
  if (typed.website) return Response.json({ sent: true });

  try {
    const answer = await fetch(`${API_URL}/email-contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toBackend(values)),
      signal: AbortSignal.timeout(12_000),
    });
    if (!answer.ok) throw new Error(`The backend answered ${answer.status}`);
  } catch (error) {
    console.error("A contact message wasn't sent.", error);
    return Response.json({ sent: false }, { status: 502 });
  }
  return Response.json({ sent: true });
}
