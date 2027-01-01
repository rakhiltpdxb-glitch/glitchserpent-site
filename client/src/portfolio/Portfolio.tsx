import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { useLocationProperty } from "wouter/use-browser-location";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  HardHat,
  Check,
  Copy,
  Factory,
  GraduationCap,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { Brand } from "../liftkit/Brand";
import { About, Experience, Credentials } from "./ProfilePages";
import LiftScene from "./LiftScene";
import Learning from "./Learning";
import "./portfolio.css";
import {
  InstructorAbout,
  InstructorExperience,
  InstructorCredentials,
} from "./Instructor";
import "./instructor.css";

const email = "rakhiltpdxb@gmail.com";
const homeTitle = document.title;
const pages = [
  { label: "Home", path: "/", content: Home },
  { label: "About", path: "/about", content: About },
  { label: "Experience", path: "/experience", content: Experience },
  { label: "Credentials", path: "/credentials", content: Credentials },
] as const;
const instructorPages = [
  pages[0],
  { label: "About", path: "/instructor", content: InstructorAbout },
  {
    label: "Experience",
    path: "/instructor/experience",
    content: InstructorExperience,
  },
  {
    label: "Credentials",
    path: "/instructor/credentials",
    content: InstructorCredentials,
  },
] as const;
type Page = (typeof pages)[number] | (typeof instructorPages)[number];
function isInstructor(page: Page) {
  return page.path.startsWith("/instructor");
}
function navigation(page: Page): readonly Page[] {
  return isInstructor(page) ? instructorPages : pages;
}
type Props = { openAccess: (screen: "login" | "signup") => void };

// Old bookmarks used fragments for the three sections on the homepage.
function publicPath() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  if (path === "/" && /^#(about|experience|credentials)$/.test(location.hash))
    return "/" + location.hash.slice(1);
  return path;
}

const facts = [
  {
    icon: HardHat,
    years: 10,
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

function Navigation({ page, openAccess }: Props & { page: Page }) {
  const [expanded, setExpanded] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const home = page.path === "/";
  useEffect(() => {
    if (!home) return;
    const contact = document.getElementById("contact");
    function trackContact() {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      // On short screens the footer can fill the view before the page ends.
      const atFooter =
        contact &&
        contact.getBoundingClientRect().top <=
          (header.current?.offsetHeight ?? 0) + 1;
      setAtContact(
        !!atFooter ||
          (atEnd && (window.scrollY > 0 || location.hash === "#contact"))
      );
    }
    trackContact();
    window.addEventListener("scroll", trackContact, { passive: true });
    window.addEventListener("resize", trackContact);
    window.addEventListener("hashchange", trackContact);
    return () => {
      window.removeEventListener("scroll", trackContact);
      window.removeEventListener("resize", trackContact);
      window.removeEventListener("hashchange", trackContact);
    };
  }, [home]);

  useEffect(() => {
    if (!expanded) return;
    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setExpanded(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [expanded]);

  function select(target: Page) {
    setExpanded(false);
    setAtContact(false);
    if (target === page) window.scrollTo(0, 0);
  }

  const contactActive = home && atContact;
  return (
    <header
      ref={header}
      className={
        "portfolio-header" + (contactActive || !home ? " scrolled" : "")
      }
      onKeyDown={event => {
        if (event.key === "Escape" && expanded) {
          setExpanded(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="folio-width portfolio-nav">
        <Link
          href="/"
          onClick={() => select(pages[0])}
          aria-label="LiftKit Engineering home"
        >
          <Brand />
        </Link>
        <nav
          aria-label="Portfolio"
          id="portfolio-links"
          className={expanded ? "expanded" : ""}
        >
          {navigation(page).map(target => (
            <Link
              key={target.path}
              href={target.path}
              aria-current={
                page === target && !contactActive ? "page" : undefined
              }
              onClick={() => select(target)}
            >
              {target.label}
            </Link>
          ))}
          {isInstructor(page) ? (
            <Link href="/#learning" onClick={() => setExpanded(false)}>
              Back to Learning
            </Link>
          ) : (
            <>
              <Link href="/learning" onClick={() => setExpanded(false)}>
                Learning <LockKeyhole aria-hidden="true" />
              </Link>
              {home ? (
                <a
                  href="#contact"
                  aria-current={contactActive ? "location" : undefined}
                  onClick={() => setExpanded(false)}
                >
                  Contact
                </a>
              ) : (
                <Link href="/#contact" onClick={() => setExpanded(false)}>
                  Contact
                </Link>
              )}
            </>
          )}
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
            onClick={event => {
              setExpanded(!expanded);
              if (!expanded && event.detail === 0) {
                requestAnimationFrame(() => {
                  header.current
                    ?.querySelector<HTMLAnchorElement>("nav a")
                    ?.focus({ preventScroll: true });
                });
              }
            }}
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
    <footer id="contact" tabIndex={-1}>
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
              <Mail aria-hidden="true" />
              {email}
            </a>
            <button
              title={feedback || "Copy email address"}
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              {feedback === "Email copied" ? <Check /> : <Copy />}
            </button>
            <small role="status">{feedback}</small>
          </div>
        </div>
        <div className="credit">
          <span>
            LiftKit Engineering{" "}
            <span className="credit-name">Developed by Rakhil TP</span>
          </span>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

function ExperienceYears({ total }: { total: number }) {
  const [years, setYears] = useState(total);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame: number;
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const t = Math.max(0, Math.min(1, (now - start) / 850));
        setYears(Math.floor(total * t * (2 - t)));
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [total]);
  return (
    <strong ref={ref} aria-label={`${total}+ years`}>
      <b aria-hidden="true">{years}+ years</b>
    </strong>
  );
}

function Home() {
  return (
    <>
      <section className="portfolio-hero" aria-labelledby="profile-name">
        <LiftScene />
        <div className="folio-width">
          <div className="intro">
            <div className="location">
              <MapPin />
              Abu Dhabi, UAE
            </div>
            <h1 id="profile-name" aria-label="Rakhil Thayat Pilamoottil">
              Rakhil Thayat
              <br />
              Pilamoottil<span>.</span>
            </h1>
            <p className="position">Appointed Person for Lifting Operations</p>
            <p className="summary">
              I’m a mechanical engineer with over 10 years in UAE oil and gas. I
              built this website and developed the{" "}
              <strong>LiftKit Engine</strong> for creating lifting plans.
            </p>
            <div className="hero-links">
              <a className="primary" href="#contact">
                Get in touch <ArrowUpRight />
              </a>
              <Link className="profile-link" href="/about">
                View profile <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="profile-strip">
        <ul className="folio-width">
          {facts.map(({ icon: Icon, title, detail, years }) => (
            <li key={detail}>
              <Icon aria-hidden="true" />
              <div>
                {years ? (
                  <ExperienceYears total={years} />
                ) : (
                  <strong>{title}</strong>
                )}
                <span>{detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Learning />
    </>
  );
}

export default function Portfolio({ openAccess }: Props) {
  const path = useLocationProperty(publicPath);
  const page =
    [...pages, ...instructorPages].find(item => item.path === path) ?? pages[0];
  const home = page.path === "/";
  const main = useRef<HTMLElement>(null);
  const previous = useRef(page);

  useLayoutEffect(() => {
    if (!home && location.pathname === "/") {
      history.replaceState(history.state, "", page.path + location.search);
    }
    document.title = home
      ? homeTitle
      : page.label +
        (isInstructor(page) ? " | Nagarajan Subbaiah" : " | Rakhil TP") +
        " | LiftKit Engineering";
    const target =
      home && ["#contact", "#learning"].includes(location.hash)
        ? document.getElementById(location.hash.slice(1))
        : null;
    if (previous.current !== page) {
      (target ?? main.current)?.focus({ preventScroll: true });
      previous.current = page;
    }
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [page, home]);

  return (
    <div className="portfolio" id="home">
      <Navigation page={page} openAccess={openAccess} />
      <main ref={main} tabIndex={-1}>
        <page.content />
      </main>
      {home ? <Contact /> : <PageFooter page={page} />}
    </div>
  );
}

function PageFooter({ page }: { page: Page }) {
  const pages = navigation(page);
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  return (
    <footer className="page-footer">
      <nav aria-label="More pages" className="folio-width">
        <Link
          href={previous.path}
          aria-label={`Previous page, ${previous.label}`}
        >
          <ArrowLeft /> {previous.label}
        </Link>
        {next ? (
          <Link href={next.path} aria-label={`Next page, ${next.label}`}>
            {next.label} <ArrowRight />
          </Link>
        ) : isInstructor(page) ? (
          <Link href="/#learning">
            Back to Learning <ArrowRight />
          </Link>
        ) : (
          <Link href="/#contact">
            Get in touch <ArrowUpRight />
          </Link>
        )}
      </nav>
    </footer>
  );
}
