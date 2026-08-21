/**
 * Style: Serpent Constellation — command-center composition with an enlarged serpent, honest status, tool tiles, and a secure intake surface.
 */
import { Link } from "wouter";
import { ArrowUpRight, Activity, Box, Braces, CloudCog, Container, Database, GitBranch, Radar, ShieldCheck, Terminal, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import SiteShell from "@/components/SiteShell";
import ContactForm from "@/components/ContactForm";

const heroImage = "/images/glitchserpent-hero-oracle.png";

const tools = [
  { icon: Terminal, name: "Linux", detail: "Systems" },
  { icon: Box, name: "Docker", detail: "Containers" },
  { icon: Container, name: "Kubernetes", detail: "Orchestration" },
  { icon: CloudCog, name: "Terraform", detail: "IaC" },
  { icon: Workflow, name: "Jenkins", detail: "CI/CD" },
  { icon: Activity, name: "Prometheus", detail: "Metrics" },
  { icon: Radar, name: "Grafana", detail: "Dashboards" },
  { icon: Braces, name: "Ansible", detail: "Config" },
];

const operations = [
  { icon: Database, title: "Automation at scale", text: "Repeatable builds, deployments, and checks designed to reduce manual drift." },
  { icon: ShieldCheck, title: "Data reliability", text: "A field-operations mindset for accurate, traceable, consistent systems." },
  { icon: Activity, title: "Monitoring & insight", text: "Metrics, logs, and dashboards that turn system behavior into action." },
  { icon: Radar, title: "Incident readiness", text: "Healthy defaults, clear runbooks, and fast recovery paths." },
];

export default function Home() {
  return <SiteShell>
    <section className="command-hero">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="command-copy">
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}><i /> DEVOPS · CLOUD · AUTOMATION · SECURITY</motion.span>
        <motion.p className="hello-line" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36, delay: 0.04 }}>Hello, I’m</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.52, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}><span>Rakhil</span> <em>tp</em></motion.h1>
        <motion.p className="command-role" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.13 }}>DevOps Engineer <b>|</b> Cloud Infrastructure <b>|</b> Cybersecurity</motion.p>
        <motion.p className="hero-lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, delay: 0.16 }}>I design, automate, and secure scalable infrastructure and delivery pipelines that power reliable, resilient systems.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.22 }}><Link className="button" href="/projects">Explore projects <ArrowUpRight size={16} /></Link><Link className="button button-ghost" href="/contact">Contact me <ArrowUpRight size={16} /></Link></motion.div>
        <div className="terminal-status command-status" aria-label="Portfolio configuration status"><div><span>rakhil@glitchserpent:~$</span> status</div><p><i className="dot online" /> SYSTEM STATUS: PUBLIC SITE ONLINE</p><p><i className="dot ready" /> PIPELINE: GITHUB ACTIONS CONFIGURED</p></div>
      </div>
      <motion.div className="command-art" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <img src={heroImage} alt="Glowing serpent visual representing connected cloud infrastructure" />
        <div className="art-tag tag-top"><ShieldCheck size={15} /> VERIFIED FLOW</div><div className="art-tag tag-bottom"><Terminal size={15} /> GLITCHSERPENT LAB</div>
      </motion.div>
    </section>

    <section className="command-tool-strip" aria-label="DevOps technology stack">{tools.map(({ icon: Icon, name, detail }) => <article className="command-tool" key={name}><Icon size={26}/><strong>{name}</strong><span>{detail}</span></article>)}</section>

    <section className="home-operations">
      <article className="impact-panel"><span className="signal-label"><i /> FROM OIL & GAS / RDAS TO DEVOPS IMPACT</span><p className="impact-copy">My experience in oil and gas and RDAS environments shaped my focus on reliability, data integrity, operational clarity, and resilient systems.</p><div className="impact-grid">{operations.map(({icon:Icon,title,text}) => <div key={title}><Icon size={22}/><h2>{title}</h2><p>{text}</p></div>)}</div></article>
      <article className="home-contact-panel"><span className="signal-label"><i /> LET’S BUILD RELIABLE SYSTEMS TOGETHER</span><ContactForm compact /></article>
    </section>

    <section className="split-section home-evidence"><div className="section-intro"><span className="eyebrow"><i /> DELIVERY MODEL</span><h2>One portfolio. Two honest environments.</h2></div><div className="section-copy"><p>The public site runs on GitHub Pages at no cost. The identical source code is also tested in a private Oracle Cloud learning laboratory where Docker, Jenkins, Terraform, K3s, Prometheus, Grafana, and security checks have real, explainable responsibilities.</p><Link href="/devops-lab" className="text-link">Explore the delivery laboratory <ArrowUpRight size={15} /></Link></div></section>
  </SiteShell>;
}
