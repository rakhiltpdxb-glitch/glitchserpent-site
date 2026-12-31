import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  HardHat,
  Check,
  ShieldCheck,
  BookOpen,
  Award,
  Copy,
  Download,
  Factory,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { Brand } from "../liftkit/Brand";
import portrait from "./rakhil.jpg";
import crane from "../liftkit/crane.svg";
import LiftScene from "./LiftScene";
import "./portfolio.css";

const email = "rakhiltpdxb@gmail.com";
const sections = ["Home", "About", "Experience", "Credentials", "Contact"];
const facts = [
  {
    icon: HardHat,
    title: "10+ years",
    detail: "UAE oil & gas experience",
  },
  { icon: BadgeCheck, title: "Certified APLO", detail: "Lifting supervisor" },
  { icon: Factory, title: "ADNOC", detail: "Onshore & offshore" },
  {
    icon: GraduationCap,
    title: "B.E. Mechanical",
    detail: "Engineering degree",
  },
];

const skills = [
  [
    "Lift planning & engineering review",
    "I categorise each lift, review the load weight and centre of gravity, and prepare lifting plans, method statements and job safety analyses for routine, tandem and critical lifts.",
  ],
  [
    "Crane selection & rigging",
    "I verify mobile and crawler crane load charts against boom length and working radius. I also check ground bearing pressure, outrigger mats and the safe working loads of rigging components.",
  ],
  [
    "Site supervision & safety",
    "I coordinate permits and exclusion zones with operations teams, check equipment certificates and lead pre-lift briefings and dry runs with operators, riggers and banksmen.",
  ],
];

const roles = [
  {
    dates: "Jul 2025 – Present",
    job: "Appointed Person for Lifting Operations",
    company: "NIGM Contracting (NIGM LLC)",
    site: "Abu Dhabi, UAE",
    description:
      "I approve lifting plans for construction and oil and gas projects. I review crane configurations and ground conditions, then coordinate site controls and critical lift rehearsals with the lifting crew.",
  },
  {
    dates: "2023 – Jul 2025",
    job: "Appointed Person for Lifting Operations",
    company: "Al Ahlia Oil Field Development Company",
    site: "ADNOC Onshore · SQM & ASAB",
    description:
      "I planned and directed crane operations at the SQM and ASAB fields. I classified lifts by risk, managed permits and escalated high-risk work for additional engineering review.",
  },
  {
    dates: "2017 – 2023",
    job: "Operations Support Engineer & Lifting Supervisor",
    company: "Al Mansoori Wireline Services (now TAQA)",
    site: "Buhasa, BAB & NEB",
    description:
      "I supervised lifts of wireline and slickline equipment at active well sites, checked lifting gear and tracked equipment movements between the operations base and field crews.",
  },
];

const credentials = [
  [
    GraduationCap,
    "Education",
    "B.E. in Mechanical Engineering",
    "2009 – 2013 · UAE MOFA attestation and MOHESR equivalency certification.",
  ],
  [
    Award,
    "Certifications",
    "APLO & Lifting Supervisor",
    "Certified Appointed Person for Lifting Operations and Lifting Supervisor.",
  ],
  [
    BookOpen,
    "Heavy lifting",
    "Larsen & Toubro",
    "Strategies for Heavy Lifting Specialization and Concepts of Heavy Lifting, completed through Coursera in March 2026.",
  ],
  [
    ShieldCheck,
    "Field safety",
    "HSE training",
    "H₂S Awareness Level 2, confined space entry, safe boat travel, basic firefighting, first aid and ADNOC Safe Driving.",
  ],
] as const;

type Props = { openAccess: (screen: "login" | "signup") => void };

function Navigation({ openAccess }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("Home");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const elements = sections.map(section =>
      document.getElementById(section.toLowerCase())
    );
    function trackSection() {
      const index = elements.findLastIndex(
        section =>
          section &&
          section.getBoundingClientRect().top <=
            (header.current?.offsetHeight ?? 0) + 60
      );
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(bottom ? "Contact" : sections[Math.max(index, 0)]);
    }
    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setExpanded(false);
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);
  return (
    <header
      ref={header}
      className={"portfolio-header" + (active !== "Home" ? " scrolled" : "")}
      onKeyDown={event => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="folio-width portfolio-nav">
        <a
          href="#home"
          onClick={() => setExpanded(false)}
          aria-label="LiftKit Engineering home"
        >
          <Brand />
        </a>
        <nav
          aria-label="Portfolio"
          id="portfolio-links"
          className={expanded ? "expanded" : ""}
        >
          {sections.map(section => (
            <a
              key={section}
              href={"#" + section.toLowerCase()}
              aria-current={active === section ? "location" : undefined}
              onClick={() => setExpanded(false)}
            >
              {section}
            </a>
          ))}
        </nav>
        <div className="account-links">
          <button
            aria-haspopup="dialog"
            onClick={() => {
              setExpanded(false);
              openAccess("login");
            }}
          >
            Log in
          </button>
          <button
            className="primary"
            aria-haspopup="dialog"
            onClick={() => {
              setExpanded(false);
              openAccess("signup");
            }}
          >
            Sign up <ArrowUpRight />
          </button>
          <button
            ref={menu}
            className="menu-toggle"
            aria-label={expanded ? "Close menu" : "Open menu"}
            aria-controls="portfolio-links"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Contact() {
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the email address to copy it.");
    }
  }
  return (
    <footer id="contact">
      <div className="folio-width">
        <div className="contact-main">
          <div>
            <span className="eyebrow">Contact</span>
            <h2>
              Get in touch<span>.</span>
            </h2>
            <p>
              For lifting operations, engineering roles or questions about
              LiftKit, send me an email.
            </p>
          </div>
          <div className="email-block">
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <button
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email address"
            >
              {feedback === "Email copied" ? <Check /> : <Copy />}
            </button>
            <small role="status">{feedback}</small>
          </div>
        </div>
        <div className="credit">
          <span>LiftKit Engineering · Developed by Rakhil TP</span>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio({ openAccess }: Props) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.06 }
    );
    root.current
      .querySelectorAll(".folio-section, .roles article, .contact-main")
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className="portfolio" id="home">
      <Navigation openAccess={openAccess} />
      <main>
        <section className="portfolio-hero" aria-labelledby="profile-name">
          <LiftScene />
          <div className="folio-width">
            <div className="intro">
              <div className="location">
                <MapPin />
                Abu Dhabi, UAE
              </div>
              <h1 id="profile-name" aria-label="Rakhil TP.">
                Rakhil <span>TP</span>
              </h1>
              <p className="position">
                Appointed Person for Lifting Operations
              </p>
              <p className="summary">
                I’m a mechanical engineer and certified lifting supervisor with
                over 10 years in the UAE oil and gas industry.
              </p>
              <div className="hero-links">
                <a className="primary" href="#contact">
                  Get in touch <ArrowUpRight />
                </a>
                <a className="cv-link" href="/Rakhil-TP-CV.pdf" download>
                  <Download />
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </section>
        <div className="profile-strip">
          <ul className="folio-width">
            {facts.map(({ icon: Icon, title, detail }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <section className="folio-width bio folio-section" id="about">
          <div className="portrait">
            <img
              src={portrait}
              width="540"
              height="648"
              loading="lazy"
              alt="Rakhil Thayat Pilamoottil"
            />
          </div>
          <div>
            <span className="eyebrow">About me</span>
            <h2>Rakhil Thayat Pilamoottil</h2>
            <p>
              At NIGM Contracting, I plan and supervise lifts for construction
              and oil and gas projects. Before a crew starts work, I check the
              crane’s reach, the ground beneath it and how the load will hang
              from the rigging.
            </p>
            <p>
              My work has taken me to ADNOC’s Buhasa, BAB, NEB, SQM and ASAB
              fields and offshore to Al Omirah Island.
            </p>
            <div className="skills">
              {skills.map(([skill, description]) => (
                <details key={skill}>
                  <summary>
                    {skill}
                    <Plus />
                  </summary>
                  <p>{description}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="experience">
          <div className="folio-width folio-section split-section">
            <div className="career-heading">
              <span className="eyebrow">Career</span>
              <h2>Experience</h2>
              <img src={crane} alt="" loading="lazy" width="460" height="205" />
            </div>
            <div className="roles">
              {roles.map(role => (
                <article key={role.company}>
                  <div className="role-dates">{role.dates}</div>
                  <h3>{role.job}</h3>
                  <div className="company">{role.company}</div>
                  <div className="site">
                    <MapPin />
                    {role.site}
                  </div>
                  <p>{role.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          id="credentials"
          className="folio-width folio-section split-section"
        >
          <div>
            <span className="eyebrow">Education & training</span>
            <h2>Credentials</h2>
            <a className="credential-link" href="/Rakhil-TP-CV.pdf" download>
              Download CV <Download />
            </a>
          </div>
          <div className="credentials-list">
            {credentials.map(([Icon, category, name, description]) => (
              <div key={category}>
                <span>
                  <Icon />
                  {category}
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Contact />
    </div>
  );
}
