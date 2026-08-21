/**
 * Style: Serpent Constellation — grouped capabilities read like a measured technical stack, not a generic logo wall.
 */
import { Terminal, Cloud, Boxes, Radar, LockKeyhole } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";

const clusters = [
  { icon: Terminal, number: "01", title: "Systems & automation", items: ["Linux administration", "Bash scripting", "Python automation", "Git workflows", "Ansible"] },
  { icon: Boxes, number: "02", title: "Delivery & orchestration", items: ["Docker", "Nginx", "Jenkins", "GitHub Actions", "Kubernetes / K3s", "Helm"] },
  { icon: Cloud, number: "03", title: "Cloud & infrastructure", items: ["Oracle Cloud Infrastructure", "AWS foundations", "Azure foundations", "Terraform", "Networking basics"] },
  { icon: Radar, number: "04", title: "Observability", items: ["Prometheus", "Grafana", "Health probes", "Logs and diagnostics", "Alert design"] },
  { icon: LockKeyhole, number: "05", title: "Security practices", items: ["Trivy image scanning", "Gitleaks secret checks", "Least privilege", "TLS / HTTPS", "Secure configuration"] },
];

export default function Skills() {
  return <SiteShell>
    <PageHero index="02" eyebrow="SKILLS / TOOLING MAP" title={<>A toolchain with <span>clear responsibilities.</span></>} description="This is a practical learning stack. Every tool appears in the DevOps Lab only where it contributes a real capability: build, provision, run, observe, or protect." />
    <section className="skill-stack">{clusters.map(({icon: Icon, number, title, items}) => <article key={title} className="skill-cluster"><div className="cluster-meta"><span>{number}</span><Icon size={25}/></div><div><h2>{title}</h2><div className="skill-pills">{items.map(item => <span key={item}>{item}</span>)}</div></div></article>)}</section>
  </SiteShell>;
}
