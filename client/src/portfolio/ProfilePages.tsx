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
  Languages,
  ClipboardCheck,
  Car,
  Plus,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import Diagram from "./Diagram";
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
  {
    icon: ClipboardCheck,
    title: "Equipment inspection & certification",
    text: "I check third-party inspection certificates, colour codes and pre-use condition for cranes, spreader beams, wire rope slings, webbing slings and shackles.",
  },
];

const roles = [
  {
    dates: "2026 – Present",
    art: 2,
    job: "Lifting Supervisor",
    company: "NIGM Contracting (NIGM LLC)",
    site: "Abu Dhabi, UAE",
    description:
      "I take responsibility for lifting operations on construction and oil and gas sites, from the first engineering review through to the lift itself. For critical lifts, I lead a dry run with the operators, riggers and banksmen.",
    responsibilities: [
      "Assist in preparing and reviewing lifting plans, method statements, rigging layouts and job safety analyses.",
      "Check mobile and crawler crane load charts against the planned radius and boom configuration. Calculate the load’s centre of gravity and assess ground bearing pressure and outrigger mat sizes.",
      "Coordinate permits, simultaneous operations and exclusion zones with site teams.",
    ],
  },
  {
    dates: "2023 – 2026",
    art: 1,
    job: "Lifting Supervisor",
    company: "Al Ahlia Oil Field Development Company",
    site: "ADNOC Onshore · SQM & ASAB",
    description:
      "I planned and directed crane operations at the SQM and ASAB fields. I classified lifts by risk and referred high-risk work for additional engineering review and authorisation.",
    responsibilities: [
      "Prepared load calculations and lift method statements. Verified crane capacity, rigging arrangements and exclusion zones.",
      "Managed permits and isolations with operations and maintenance teams before work began.",
      "Directed crane operators, riggers and banksmen, and checked the inspection history of cranes and lifting accessories.",
    ],
  },
  {
    dates: "2017 – 2023",
    art: 0,
    job: "Operations Support Engineer – Lifting Supervisor",
    company: "Al Mansoori Wireline Services (now TAQA)",
    site: "Buhasa, BAB & NEB",
    description:
      "I supervised the arrival, lifting and removal of wireline and slickline equipment at active ADNOC well sites. My crews handled toolstrings and pressure control equipment. We recorded no lifting incidents during my time in this role.",
    responsibilities: [
      "Checked inspection records for cranes, rigging gear and pressure control equipment.",
      "Coordinated equipment movement between the operations base and field crews, tracking each tool from issue to return.",
      "Reported equipment status, operating hours and lifting activity in daily service reports and monthly client summaries.",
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
    title: "Lifting Supervisor",
    items: [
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
    <a
      className="primary"
      href="/Rakhil-TP-CV.pdf"
      download="Rakhil-TP-CV.pdf"
    >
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
            <p>Lifting Supervisor</p>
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
            I’m a certified lifting supervisor and mechanical engineer based in
            Abu Dhabi. I’ve spent over 10 years in the UAE working in upstream
            oil and gas and in engineering, procurement and construction.
          </p>
          <p>
            I specialise in the supervision, planning and engineering review of
            routine, non-routine, tandem and critical lifts, onshore and
            offshore.
          </p>
          <p>
            I started in wireline operations, moving equipment between the base
            and active well sites. Today at NIGM Contracting, I supervise
            lifting on construction and oil and gas sites, review and implement
            approved lifting plans and lead crews through critical lifts.
          </p>
          <p>
            My field experience spans ADNOC’s Buhasa, BAB, NEB, SQM and ASAB
            fields and offshore work on Al Omirah Island.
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
        <section className="profile-facts" aria-label="Professional background">
          <div>
            <GraduationCap aria-hidden="true" />
            <h3>Education</h3>
            <p>
              B.E. in Mechanical Engineering, 2009–2013. UAE Ministry of Foreign
              Affairs attestation and higher education equivalency.
            </p>
          </div>
          <div>
            <BookOpen aria-hidden="true" />
            <h3>Standards & guidance</h3>
            <p>
              I follow ADNOC HSE PSW CP 19, BS 7121, LOLER and LEEA guidance
              when supervising, planning and reviewing lifts.
            </p>
          </div>
          <div>
            <Languages aria-hidden="true" />
            <h3>Languages</h3>
            <p>
              Malayalam is my first language. I use English professionally and
              speak conversational Hindi and Tamil.
            </p>
          </div>
          <div>
            <Car aria-hidden="true" />
            <h3>Driving licences</h3>
            <p>
              I hold manual light vehicle driving licences in the UAE and India.
            </p>
          </div>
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
              From supervising wireline equipment lifts at ADNOC well sites to
              supervising critical lifts for construction and oil and gas
              projects.
            </p>
          </div>
        </div>
      </div>
      <div className="folio-width page-body roles">
        {roles.map(role => (
          <article key={role.company}>
            <div className="role-dates">
              {role.dates}
              <Diagram index={role.art} />
            </div>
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
              <details open>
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
            <Link className="primary" href="/about">
              View profile <ArrowUpRight />
            </Link>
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
