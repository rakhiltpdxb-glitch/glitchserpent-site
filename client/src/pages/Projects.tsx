/**
 * Style: Serpent Constellation — asymmetric project evidence cards with clear scope labels and concrete outcomes.
 */
import { ArrowUpRight, Braces, Database, ServerCog } from "lucide-react";
import { Link } from "wouter";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";

const projects = [
  { icon: ServerCog, type: "FLAGSHIP / IN PROGRESS", title: "GlitchSerpent DevOps Portfolio Platform", text: "A multi-page portfolio paired with a repeatable DevOps lab: Docker packaging, Jenkins smoke tests, Terraform container provisioning, K3s deployment, monitoring, and security checks.", tags: ["Docker", "Jenkins", "Terraform", "K3s", "Prometheus"], link: "/devops-lab" },
  { icon: Database, type: "OPERATIONS / DATA", title: "RDAS and real-time operations practice", text: "Operational data-acquisition work involving disciplined diagnostics, system awareness, technical documentation, and reliable data flow in demanding field environments.", tags: ["RDAS", "Linux", "Diagnostics", "Documentation"], link: "/activities" },
  { icon: Braces, type: "AUTOMATION / NEXT", title: "Linux automation evidence pack", text: "A planned collection of small, focused Bash, Python, and Ansible demonstrations for repeatable Linux checks and operational reporting.", tags: ["Bash", "Python", "Ansible", "Linux"], link: "/activities" },
];

export default function Projects() {
  return <SiteShell>
    <PageHero index="03" eyebrow="PROJECTS / EVIDENCE" title={<>Projects that show the <span>work behind the tools.</span></>} description="This portfolio prioritizes explainable, demonstrable technical work. Each project has an operating context, a defined toolchain, and a validation path." />
    <section className="project-list">{projects.map(({icon: Icon, type, title, text, tags, link}, index) => <article className="project-card" key={title}><div className="project-number">0{index + 1}</div><div className="project-icon"><Icon size={28}/></div><div className="project-content"><span className="signal-label"><i /> {type}</span><h2>{title}</h2><p>{text}</p><div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><Link href={link} className="project-arrow" aria-label={`Open ${title}`}><ArrowUpRight size={22}/></Link></article>)}</section>
  </SiteShell>;
}
