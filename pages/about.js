import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../components/ui/Container";
import { ABOUT_CONTENT } from "../lib/constants";
import SEO from "@/components/SEO";

function AboutLinks({ className }) {
  return (
    <div className={className}>
      {/* LinkedIn */}
      <a
        href={ABOUT_CONTENT.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 rounded-lg border px-6 py-3 font-medium transition-colors hover:bg-foreground hover:text-background"
        style={{ borderColor: "var(--color-border)" }}>
        <svg
          aria-hidden="true"
          focusable="false"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
        LinkedIn
      </a>

      {/* Botón descarga CV */}
      <a
        href={ABOUT_CONTENT.links.cv}
        download
        className="btn-secondary">
        <svg
          aria-hidden="true"
          focusable="false"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Descargar CV
      </a>
    </div>
  );
}

export default function About() {
  const reduceMotion = useReducedMotion();
  const { name, title, image, intro, sections, links, seo } = ABOUT_CONTENT;

  return (
    <>
      <SEO title={seo.title} description={seo.description} path="/about" />

      <section className="py-section-sm pt-24 md:py-section md:pt-28">
        <Container>
          {/* Mobile: presentación, foto, narrativa y acciones.
              Desktop: foto y acciones a la izquierda, texto a la derecha. */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[auto_1fr] md:gap-x-12 lg:gap-x-20"
          >
            <div className="min-w-0 md:col-start-2 md:row-start-1">
              <h1 className="mb-2 text-h1 text-magenta-500 dark:text-cyan-500">
                {intro.title}
              </h1>
              <p className="text-xl font-medium">{title}</p>
              <p className="mt-6 text-body-lg text-neutral-700 dark:text-neutral-300">
                {intro.lead}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-6 md:col-start-1 md:row-start-1 md:row-span-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-700">
                <Image
                  src={image}
                  alt={name}
                  fill
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
              <AboutLinks className="hidden flex-col gap-6 md:flex" />
            </div>

            <div className="flex min-w-0 flex-col gap-10 md:col-start-2 md:row-start-2">
              {sections.map((section) => (
                <section key={section.id} aria-labelledby={section.id}>
                  <div className="mb-4">
                    <div
                      aria-hidden="true"
                      className="mb-2 h-px w-20 bg-magenta-500 dark:bg-cyan-500"
                    />
                    <h2
                      id={section.id}
                      className="text-body font-semibold uppercase tracking-wide text-magenta-500 dark:text-cyan-500"
                    >
                      {section.title}
                    </h2>
                  </div>
                  {section.highlight && (
                    <p className="mb-4 text-xl font-medium">
                      {section.highlight}
                    </p>
                  )}
                  <p className="text-body-lg text-neutral-700 dark:text-neutral-300">
                    {section.content}
                  </p>
                </section>
              ))}

              <Link
                href={links.projects.href}
                className="inline-flex w-fit items-center gap-2 font-medium text-magenta-500 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-cyan-500"
              >
                {links.projects.label}
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <AboutLinks className="flex flex-col gap-6 md:hidden" />
          </motion.div>
        </Container>
      </section>
    </>
  );
}
