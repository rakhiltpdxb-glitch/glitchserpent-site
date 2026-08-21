/**
 * Style: Serpent Constellation — a curated evidence library, not an invented testimonial or activity feed.
 */
import { ExternalLink, FileText, FolderOpen, Info } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";

const activities = [
  { slot: "01", title: "Evidence Record 01", category: "PDF document awaiting upload", file: "/activities/activity-01.pdf" },
  { slot: "02", title: "Evidence Record 02", category: "PDF document awaiting upload", file: "/activities/activity-02.pdf" },
  { slot: "03", title: "Evidence Record 03", category: "PDF document awaiting upload", file: "/activities/activity-03.pdf" },
  { slot: "04", title: "Evidence Record 04", category: "PDF document awaiting upload", file: "/activities/activity-04.pdf" },
  { slot: "05", title: "Evidence Record 05", category: "PDF document awaiting upload", file: "/activities/activity-05.pdf" },
  { slot: "06", title: "Evidence Record 06", category: "PDF document awaiting upload", file: "/activities/activity-06.pdf" },
];

export default function Activities() {
  return <SiteShell>
    <PageHero index="04" eyebrow="ACTIVITIES / PDF LIBRARY" title={<>A home for <span>work evidence.</span></>} description="Add your activity reports, certifications, project write-ups, course records, or technical evidence as PDFs. The page is ready; you only upload files with the supplied names." />
    <section className="activities-section pt-0">
      <div className="evidence-route" aria-hidden="true"><span>01</span><i /><b /><i /><span>06</span></div>
      <div className="mb-7 flex flex-col gap-4 border border-[var(--line)] bg-[rgba(10,31,35,.6)] p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-3"><Info className="mt-1 shrink-0 text-[var(--amber)]" size={20}/><p className="m-0 max-w-3xl text-sm leading-7 text-[var(--muted)]">No code change is required to use these six slots. Rename your PDFs exactly as shown below, then upload them to the repository folder <code className="rounded border border-[var(--line)] px-1.5 py-0.5 text-[var(--cyan)]">client/public/activities/</code>. The matching card opens the PDF automatically after deployment.</p></div>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{activities.map((activity) => <article className="group border border-[var(--line)] bg-[rgba(8,25,29,.54)] p-6 transition duration-200 hover:-translate-y-1 hover:border-[var(--line-strong)]" key={activity.slot}>
        <div className="mb-10 flex items-start justify-between"><span className="font-mono text-xs text-[var(--amber)]">{activity.slot}</span><FileText className="text-[var(--cyan)]" size={27}/></div>
        <p className="signal-label"><i /> ARCHIVAL EVIDENCE</p><h2 className="mb-2 mt-3 font-[Space_Grotesk] text-2xl font-bold tracking-tight">{activity.title}</h2><p className="mb-5 text-sm leading-7 text-[var(--muted)]">{activity.category}</p>
        <div className="mb-5 flex flex-wrap gap-2 font-mono text-[.62rem] tracking-[.08em]"><span className="border border-[var(--line)] px-2 py-1 text-[var(--cyan)]">TYPE: PDF</span><span className="border border-[rgba(255,200,87,.32)] px-2 py-1 text-[var(--amber)]">STATUS: AWAITING FILE</span></div>
        <a className="inline-flex items-center gap-2 border-b border-[rgba(114,242,155,.45)] pb-1 text-sm font-bold text-[var(--green)]" href={activity.file} target="_blank" rel="noreferrer">Open record <ExternalLink size={15}/></a>
      </article>)}</div>
      <div className="mt-7 flex items-center gap-3 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)]"><FolderOpen size={17} className="text-[var(--cyan)]"/> All placeholders become usable as soon as the corresponding PDF is uploaded.</div>
    </section>
  </SiteShell>;
}
