/**
 * Style: Serpent Constellation — dark, calm form with visible focus states and no exposed email endpoint.
 */
import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || "";

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!FORMSPREE_ENDPOINT.startsWith("https://formspree.io/f/")) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const form = event.currentTarget;
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Message was not accepted");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={compact ? "contact-form compact" : "contact-form"} onSubmit={handleSubmit}>
      <div className="form-row"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required placeholder="Your name" /></div>
      <div className="form-row"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
      <div className="form-row"><label htmlFor="phone">Phone <span>optional</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" /></div>
      <div className="form-row"><label htmlFor="message">Comments</label><textarea id="message" name="message" required rows={6} placeholder="Tell me about your project, role, or question." /></div>
      <input className="honeypot" tabIndex={-1} autoComplete="off" name="_gotcha" />
      <input type="hidden" name="_subject" value="New GlitchSerpent contact message" />
      <button className="button" disabled={status === "sending"} type="submit"><Send size={16} /> {status === "sending" ? "Sending…" : "Send message"}</button>
      {status === "sent" && <p className="form-status success"><CheckCircle2 size={16} /> Thank you — your message was sent.</p>}
      {status === "error" && <p className="form-status error"><AlertCircle size={16} /> Before publishing, add your Formspree form ID to `ContactForm.tsx`. The manual shows exactly where.</p>}
    </form>
  );
}
