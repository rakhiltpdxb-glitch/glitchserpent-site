/**
 * Style: Serpent Constellation — a crisp technical navigation system with clear multi-page escape routes.
 */
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useState, type ReactNode } from "react";
import SerpentMark from "./SerpentMark";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/activities", label: "Activities" },
  { href: "/devops-lab", label: "DevOps Lab" },
];

export default function SiteShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="nav-wrap">
          <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="GlitchSerpent home">
            <SerpentMark size={39} />
            <span>Glitch<span>Serpent</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={location === link.href ? "nav-link active" : "nav-link"}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link href="/contact" className="nav-contact">Contact <ArrowUpRight size={14} /></Link>
            <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={location === link.href ? "mobile-link active" : "mobile-link"} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="mobile-link contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        )}
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="brand footer-brand"><SerpentMark size={32} /><span>Glitch<span>Serpent</span></span></div>
            <p>Reliable automation, observable systems, and operational discipline.</p>
          </div>
          <div className="footer-links">
            <span className="signal-label"><i /> Explore</span>
            <Link href="/projects">Projects</Link>
            <Link href="/activities">Activities</Link>
            <Link href="/devops-lab">DevOps Lab</Link>
          </div>
          <div className="footer-links">
            <span className="signal-label"><i /> Connect</span>
            <a href="mailto:gamesdummymws@gmail.com"><Mail size={15} /> Email</a>
            <a href="https://github.com/rakhiltpdxb-glitch" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Rakhil T. P.</span><span>Built as a public portfolio + DevOps laboratory.</span></div>
      </footer>
    </div>
  );
}
