/**
 * Style: Serpent Constellation — asymmetric editorial page headers with a numbered evidence rail.
 */
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
};

export default function PageHero({ index, eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-rail"><span>{index}</span><i /></div>
      <motion.div className="page-hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}>
        <span className="eyebrow"><i /> {eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </motion.div>
    </section>
  );
}
