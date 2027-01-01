import { Link } from "wouter";
import {
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  DraftingCompass,
  GraduationCap,
  HardHat,
  MapPin,
  Plus,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import portrait from "./nagarajan.png";
import Diagram from "./Diagram";

const expertise = [
  [
    DraftingCompass,
    "Lift planning and review",
    "I prepare lift plans and review subcontractor drawings, crane positions, calculations and methods before the team goes to site.",
  ],
  [
    ScanLine,
    "Tandem lifts and rigging",
    "I calculate how cranes share the load, select rigging and coordinate the movements of both operators.",
  ],
  [
    HardHat,
    "Site supervision and mentoring",
    "I brief riggers, banksmen and supervisors on the lift sequence and the points where work must pause for checks.",
  ],
  [
    ClipboardCheck,
    "Equipment and ground checks",
    "I check crane and rigging certificates, assess ground support and verify that the crane configuration matches the plan.",
  ],
] as const;

export function InstructorAbout() {
  return (
    <div className="folio-page instructor-page">
      <div className="profile-banner about-banner">
        <div className="folio-width">
          <div className="banner-copy">
            <span className="eyebrow">Instructor profile</span>
            <h1>
              Nagarajan <span>Subbaiah</span>
            </h1>
            <p>Senior Appointed Person for Lifting Operations</p>
            <div className="profile-location">
              <MapPin /> Abu Dhabi, UAE
            </div>
          </div>
          <div className="portrait">
            <img
              width="296"
              height="355"
              src={portrait}
              alt="Nagarajan Subbaiah"
            />
          </div>
        </div>
      </div>
      <div className="folio-width page-body bio">
        <section>
          <h2>My work</h2>
          <p>
            I started in field rigging and went on to plan and supervise complex
            lifts across more than 20 locations in the UAE. My work has ranged
            from lowering 48-inch pipelines to installing offshore modules.
          </p>
          <p>
            On the Lower Zakum and Hail &amp; Ghasha projects, I worked with
            lifting teams to plan how loads would move safely through busy
            sites.
          </p>
          <p>
            I created LiftKit Learning to help you work through the same
            questions we face on site. Where will the load balance? What changes
            as the crane turns? When should the team stop?
          </p>
          <div className="bio-actions">
            <Link className="primary" href="/instructor/experience">
              View experience <ArrowRight />
            </Link>
            <Link href="/instructor/credentials">
              Credentials <ArrowRight />
            </Link>
          </div>
        </section>
        <section className="skills">
          <h2>Areas of expertise</h2>
          {expertise.map(([Icon, title, copy]) => (
            <details key={title}>
              <summary>
                <Icon />
                {title}
                <Plus className="expand-icon" />
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </section>
        <section className="profile-facts" aria-label="Professional background">
          <div>
            <GraduationCap />
            <h3>Education</h3>
            <p>B.E. and M.E. in Aeronautical Engineering.</p>
          </div>
          <div>
            <BookOpen />
            <h3>Training &amp; approvals</h3>
            <p>
              LEEA-accredited APLO training and ADNOC Offshore TID acceptance
              for mobile crane lifts.
            </p>
          </div>
          <div>
            <HardHat />
            <h3>Project experience</h3>
            <p>
              Lower Zakum, Hail &amp; Ghasha and the ESTIDAMA Pipeline Project.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

const roles = [
  [
    "Mar 2026 – Present",
    "Third-Party Lifting Appointed Person",
    "TRE Energies Services and Trainings LLC",
    "Lower Zakum and Hail & Ghasha",
    "I review subcontractor lift plans and supervise lifts for bridges, deck structures and accommodation modules on Al Omairah Island. My work also includes coordinating tandem lifts and mentoring rigging teams.",
    2,
  ],
  [
    "Oct 2025 – Feb 2026",
    "Lifting Appointed Person and Performing Authority",
    "Target Engineering Construction Company",
    "Hail & Ghasha Development Project, Package 1",
    "I coordinated two cranes to erect a flare tower, planned sheet-piling lifts and supervised the installation of tanks, process skids and prefabricated structures.",
    1,
  ],
  [
    "Jul 2025 – Oct 2025",
    "Appointed Person for Lifting Operations",
    "Galfar Engineering & Contracting",
    "ESTIDAMA Sales Gas Pipeline, Packages 4 and 7",
    "I managed lifting operations for 48-inch pipelines, coordinated multi-crane installations and checked equipment certification before mobilisation.",
    0,
  ],
  [
    "Nov 2020 – Jun 2025",
    "Field Engineer and Lifting Appointed Person",
    "Al Ahlia Oil Field Development Co.",
    "ADNOC Onshore and Offshore",
    "I worked on well integrity and intervention projects, combining field engineering with planning and supervision of lifting operations.",
    2,
  ],
  [
    "May 2016 – Oct 2020",
    "Rigger to Lifting Supervisor",
    "Al Mansoori Petroleum Services",
    "Bu Hasa Field, UAE",
    "I began in certificate administration and progressed through rigging and assistant operator roles to supervise lifting for slickline, rig and well integrity work.",
    1,
  ],
] as const;
function Banner({ career = false }: { career?: boolean }) {
  return (
    <div
      className={
        "profile-banner " + (career ? "career-banner" : "training-banner")
      }
    >
      <div className="folio-width">
        <div className="banner-copy">
          <span className="eyebrow">Nagarajan Subbaiah</span>
          <h1>
            {career ? "Experience" : "Credentials"}
            <span>.</span>
          </h1>
          <p>
            {career
              ? "Over a decade of lifting work across more than 20 UAE locations."
              : "Engineering education, lifting qualifications, project approvals and recognition."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function InstructorExperience() {
  return (
    <div className="folio-page">
      <Banner career />
      <div className="folio-width page-body roles instructor-roles">
        {roles.map(([dates, job, company, site, description, index]) => (
          <article key={company}>
            <div className="role-dates">
              {dates}
              <Diagram index={index} />
            </div>
            <div className="role-copy">
              <h2>{job}</h2>
              <div className="employer">
                <strong>{company}</strong>
                <span>
                  <MapPin />
                  {site}
                </span>
              </div>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
const credentials = [
  [
    ShieldCheck,
    "Client approvals",
    "Appointed Person for Lifting Operations",
    [
      "ADNOC Offshore TID acceptance for all lift categories within the onshore mobile crane scope.",
      "ADNOC Gas approval for the ESTIDAMA Pipeline Project.",
    ],
  ],
  [
    HardHat,
    "Hail & Ghasha • Package 1",
    "Project assessments",
    [
      "Lifting Appointed Person practical assessment.",
      "Lifting Performing Authority and Lifting Permit Issuer assessments.",
    ],
  ],
  [
    BookOpen,
    "Professional training",
    "Lifting and work management",
    [
      "Five-day LEEA-accredited APLO course with Arbrit Safety Training.",
      "ADNOC work management system training and offshore HSE induction.",
    ],
  ],
  [
    GraduationCap,
    "Education",
    "Aeronautical engineering",
    [
      "Master of Engineering in Aeronautical Engineering.",
      "Bachelor of Engineering in Aeronautical Engineering, first class.",
    ],
  ],
  [
    Award,
    "Recognition",
    "Safety and field performance",
    [
      "Best Performing Authority, NPCC–Saipem JV, Hail & Ghasha, January 2026.",
      "ADNOC recognition for lifting safety at Hail & Ghasha, March 2026.",
      "ADNOC Onshore letters of appreciation for well intervention work in 2024.",
    ],
  ],
] as const;
export function InstructorCredentials() {
  return (
    <div className="folio-page">
      <Banner />
      <div className="folio-width page-body qualifications">
        {credentials.map(([Icon, category, title, items]) => (
          <article key={title}>
            <div className="qualification-icon">
              <Icon />
            </div>
            <div>
              <span className="category">{category}</span>
              <h2>{title}</h2>
              <ul>
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
