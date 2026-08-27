import Head from "next/head";
import { motion } from "framer-motion";
import Container from "../components/ui/Container";
import ProjectCard from "../components/ui/ProjectCard";
import ScrollIndicator from "../components/ui/ScrollIndicator";
import ScrollRevealText from "../components/ui/ScrollRevealText";
import {
  HOME_CONTENT,
  FEATURED_PROJECTS,
  SITE_METADATA,
} from "../lib/constants";
import SEO from "@/components/SEO";

/**
 * HOME - Página principal
 *
 * Estructura:
 * 1. Hero Reveal  — Sticky scroll-driven: el usuario scrollea
 *                   a través de 200vh mientras el texto se ilumina.
 *                   Solo cuando agota ese espacio el scroll continúa.
 * 2. BentoGrid    — 5 proyectos con staging cinematográfico
 */

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Head>
        <title>{SITE_METADATA.title}</title>
        <meta name="description" content={SITE_METADATA.description} />
      </Head>

      {/* ─── 1. Hero ──────────────────────────────────────────────────────── */}
      <section className="relative z-10">
        <Container>
          <ScrollRevealText
            text={`${HOME_CONTENT.hero.title} ${HOME_CONTENT.hero.subtitle}`}
            className="max-w-5xl"
          />
        </Container>
        <ScrollIndicator />
      </section>

      {/* ─── 2. BentoGrid ────────────────────────────────────────────────── */}
      <section className="py-section-sm md:py-section">
        <div className="mx-auto w-full px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-6 md:gap-2">
            {FEATURED_PROJECTS.map((project, index) => {
              const delay = index === 0 ? 0.2 : 0.2 + index * 0.1;

              let gridClasses = "";
              if (project.size === "large") {
                gridClasses = "md:col-span-4 md:row-span-2";
              } else if (index === 1 || index === 2) {
                gridClasses = "md:col-span-2 md:row-span-1";
              } else {
                gridClasses = "md:col-span-3 md:row-span-1";
              }

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.6,
                    delay,
                    ease: [0.21, 0.45, 0.27, 0.9],
                  }}
                  className={gridClasses}>
                  <ProjectCard project={project} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
