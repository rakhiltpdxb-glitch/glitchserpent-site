import { Link } from "wouter";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  DraftingCompass,
  GraduationCap,
  HardHat,
  MapPin,
  Plus,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import portrait from "./rakhil.jpg";
import crane from "../liftkit/crane.svg";
import "./profile-pages.css";

const skills = [
  {
    icon: DraftingCompass,
    title: "Lift planning & engineering review",
    text: "I classify the lift, check the load weight and centre of gravity, and prepare the lifting plan, method statement and job safety analysis. My work covers routine, tandem and critical lifts.",
  },
  {
    icon: ScanLine,
    title: "Crane selection & rigging",
    text: "I check mobile and crawler crane load charts against boom length and working radius. I also review ground bearing pressure, outrigger mat sizes and the safe working loads of rigging components.",
  },
  {
    icon: HardHat,
    title: "Site supervision & safety",
    text: "I coordinate permits and exclusion zones with site teams, check equipment certificates and lead briefings and dry runs with operators, riggers and banksmen.",
  },
];

const roles = [
  {
    dates: "Jul 2025 – Present",
    job: "Appointed Person for Lifting Operations",
    company: "NIGM Contracting (NIGM LLC)",
    site: "Abu Dhabi, UAE",
    description:
      "I review and approve lifting plans for construction and oil and gas projects. I check crane configurations and ground conditions, then coordinate site controls and critical lift rehearsals with the crew.",
    responsibilities: [
      "Review rigging layouts, lift method statements and job safety analyses.",
      "Verify third-party inspection certificates for cranes, spreader beams, slings and shackles.",
      "Coordinate permits, simultaneous operations and exclusion zones with site teams.",
    ],
  },
  {
    dates: "2023 – Jul 2025",
    job: "Appointed Person for Lifting Operations",
    company: "Al Ahlia Oil Field Development Company",
    site: "ADNOC Onshore · SQM & ASAB",
    description:
      "I planned and directed crane operations at the SQM and ASAB fields. I classified lifts by risk and referred high-risk work for additional engineering review and authorisation.",
    responsibilities: [
      "Prepared load calculations and checked crane capacity and rigging configurations.",
      "Managed work permits, isolations and pre-job safety checks.",
      "Directed lifting crews and coordinated inspections with operations and maintenance teams.",
    ],
  },
  {
    dates: "2017 – 2023",
    job: "Operations Support Engineer & Lifting Supervisor",
    company: "Al Mansoori Wireline Services (now TAQA)",
    site: "Buhasa, BAB & NEB",
    description:
      "I supervised lifts of wireline and slickline equipment at active ADNOC well sites. I also coordinated the movement of tools and pressure control equipment between the operations base and field crews.",
    responsibilities: [
      "Checked inspection records for cranes, rigging gear and pressure control equipment.",
      "Managed equipment movement requests and tracked tools issued to field crews.",
      "Prepared daily service reports and monthly summaries of field operations.",
    ],
  },
];

const qualifications = [
  {
    icon: GraduationCap,
    category: "Education",
    title: "B.E. in Mechanical Engineering",
    detail: "2009 – 2013",
    items: [
      "UAE Ministry of Foreign Affairs attestation",
      "Ministry of Higher Education and Scientific Research equivalency certificate",
    ],
  },
  {
    icon: Award,
    category: "Lifting certifications",
    title: "APLO & Lifting Supervisor",
    items: [
      "Appointed Person for Lifting Operations (APLO)",
      "Lifting Supervisor",
    ],
  },
  {
    icon: BookOpen,
    category: "Professional development",
    title: "Heavy lifting",
    detail: "Larsen & Toubro · Coursera · March 2026",
    items: [
      "Strategies for Heavy Lifting Specialization",
      "Concepts of Heavy Lifting",
    ],
  },
  {
    icon: ShieldCheck,
    category: "Safety training",
    title: "HSE & field safety",
    items: [
      "H₂S Awareness Level 2 and Confined Space Entry",
      "Basic Fire Fighting and Basic First Aid",
      "Travel Safely by Boat and ADNOC Safe Driving",
    ],
  },
];

function DownloadCV() {
  return (
    <a className="primary" href="/Rakhil-TP-CV.pdf" download>
      <Download /> Download CV
    </a>
  );
}

export function About() {
  return (
    <div id="about" className="folio-page">
      <div className="profile-banner about-banner">
        <div className="folio-width">
          <div className="banner-copy">
            <span className="eyebrow">About me</span>
            <h1>
              Rakhil Thayat <span>Pilamoottil</span>
            </h1>
            <p>Appointed Person for Lifting Operations</p>
            <div className="profile-location">
              <MapPin /> Abu Dhabi, UAE
            </div>
          </div>
          <div className="portrait">
            <img
              src={portrait}
              width="540"
              height="648"
              alt="Rakhil Thayat Pilamoottil"
            />
          </div>
        </div>
      </div>
      <div className="folio-width page-body bio">
        <section>
          <h2>My work</h2>
          <p>
            I’m a mechanical engineer and certified lifting supervisor with over
            10 years in the UAE oil and gas industry. At NIGM Contracting, I
            plan and supervise lifts for construction and oil and gas projects.
          </p>
          <p>
            My work has taken me to ADNOC’s Buhasa, BAB, NEB, SQM and ASAB
            fields and offshore to Al Omirah Island.
          </p>
          <div className="bio-actions">
            <DownloadCV />
            <Link href="/#contact">
              Get in touch <ArrowUpRight />
            </Link>
          </div>
        </section>
        <section className="skills">
          <h2>Areas of expertise</h2>
          {skills.map(({ icon: Icon, title, text }) => (
            <details key={title}>
              <summary>
                <Icon />
                {title}
                <Plus className="expand-icon" />
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <div id="experience" className="folio-page">
      <div className="profile-banner career-banner">
        <div className="folio-width">
          <div className="banner-copy">
            <span className="eyebrow">Rakhil TP</span>
            <h1>
              Experience<span>.</span>
            </h1>
            <p>
              I’ve spent over a decade planning and supervising lifts at UAE oil
              fields and construction sites.
            </p>
          </div>
        </div>
      </div>
      <div className="folio-width page-body roles">
        {roles.map(role => (
          <article key={role.company}>
            <div className="role-dates">{role.dates}</div>
            <div className="role-copy">
              <h2>{role.job}</h2>
              <div className="employer">
                <strong>{role.company}</strong>
                <span>
                  <MapPin />
                  {role.site}
                </span>
              </div>
              <p>{role.description}</p>
              <details>
                <summary>
                  Key responsibilities <Plus className="expand-icon" />
                </summary>
                <ul>
                  {role.responsibilities.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Credentials() {
  return (
    <div id="credentials" className="folio-page">
      <div className="profile-banner training-banner">
        <div className="folio-width">
          <div className="banner-copy">
            <span className="eyebrow">Rakhil TP</span>
            <h1>
              Credentials<span>.</span>
            </h1>
            <DownloadCV />
          </div>
          <img src={crane} alt="" width="460" height="205" />
        </div>
      </div>
      <div className="folio-width page-body qualifications">
        {qualifications.map(
          ({ icon: Icon, category, title, detail, items }) => (
            <article key={title}>
              <div className="qualification-icon">
                <Icon />
              </div>
              <div>
                <span className="category">{category}</span>
                <h2>{title}</h2>
                {detail && <div className="qualification-detail">{detail}</div>}
                <ul>
                  {items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          )
        )}
      </div>
    </div>
  );
}
