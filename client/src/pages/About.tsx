/**
 * Style: Serpent Constellation — editorial narrative panels connected by a numbered evidence rail.
 */
import { BadgeCheck, FileCheck2, Gauge, Shield } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";

const principles = [
  { icon: Gauge, title: "Diagnose before acting", text: "I approach systems by first understanding the signal, failure mode, operating constraints, and evidence needed to make a safe decision." },
  { icon: FileCheck2, title: "Document what matters", text: "Clear handovers, auditable operating procedures, and reproducible technical notes make systems easier to run and improve." },
  { icon: Shield, title: "Design for dependable operation", text: "Automation and security controls are most useful when they make the normal workflow safer, repeatable, and visible." },
  { icon: BadgeCheck, title: "Learn through verification", text: "Each new DevOps tool in this portfolio has a specific demonstration, test command, or dashboard rather than being listed without evidence." },
];

export default function About() {
  return <SiteShell>
    <PageHero index="01" eyebrow="ABOUT / OPERATING STORY" title={<>A field-engineering mindset for <span>reliable systems.</span></>} description="I bring together operations experience, Linux discipline, technical documentation, and practical cloud automation to create delivery environments that can be understood and maintained." />
    <section className="narrative-grid">
      <article className="narrative-card featured"><span className="signal-label"><i /> ORIGIN</span><h2>From field operations to platform operations.</h2><p>In oil and gas field environments, system uptime, clean data, accurate handover, and disciplined diagnostics are not abstract ideas. That experience shaped how I think about automation and reliability engineering today.</p></article>
      <article className="narrative-card"><span className="signal-label"><i /> NOW</span><h3>Practical DevOps growth</h3><p>I am building hands-on capability in Linux, Git, Docker, Jenkins, Terraform, Kubernetes, Prometheus, Grafana, cloud platforms, and security-aware delivery workflows.</p></article>
      <article className="narrative-card"><span className="signal-label"><i /> FOCUS</span><h3>Evidence over buzzwords</h3><p>Each project is documented with architecture, source code, commands, validation, screenshots, and clear notes on what runs in production versus a laboratory environment.</p></article>
    </section>
    <section className="principles-section"><div className="section-intro"><span className="eyebrow"><i /> WORKING PRINCIPLES</span><h2>How I approach technical work.</h2></div><div className="principles-grid">{principles.map(({icon: Icon, title, text}, i) => <article className="principle-card" key={title}><span>0{i + 1}</span><Icon size={25}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
  </SiteShell>;
}
