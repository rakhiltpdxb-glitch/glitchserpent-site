/**
 * Style: Serpent Constellation — a direct contact route with a calm form and honest setup instructions.
 */
import { Mail, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return <SiteShell>
    <PageHero index="06" eyebrow="CONTACT / START A CONVERSATION" title={<>Let’s build something <span>reliable.</span></>} description="Use the contact form for opportunities, collaboration, questions, or technical discussions. Messages are sent to your chosen inbox through Formspree after its one-time configuration." />
    <section className="contact-section pt-0"><div className="contact-route" aria-hidden="true"><span>INTAKE</span><i/><b/><i/><span>RESPONSE</span></div><div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]"><aside className="border border-[var(--line)] bg-[rgba(10,31,35,.52)] p-7"><span className="signal-label"><i /> DIRECT ROUTES</span><h2 className="mt-5 font-[Space_Grotesk] text-3xl font-bold tracking-[-.055em]">Good work starts with a clear brief.</h2><p className="mt-4 text-sm leading-7 text-[var(--muted)]">Tell me the problem, the environment, and the outcome you need. I will respond by email.</p><a className="mt-7 inline-flex items-center gap-2 border-b border-[rgba(114,242,155,.45)] pb-1 text-sm font-bold text-[var(--green)]" href="mailto:gamesdummymws@gmail.com"><Mail size={16}/> gamesdummymws@gmail.com</a><div className="mt-10 border-t border-[var(--line)] pt-5"><div className="flex gap-3"><ShieldCheck className="shrink-0 text-[var(--cyan)]" size={19}/><p className="m-0 text-xs leading-6 text-[var(--muted)]">The form uses Formspree so your email address is configured privately in its dashboard rather than embedded as a public recipient endpoint in the website.</p></div></div></aside><ContactForm /></div></section>
  </SiteShell>;
}
