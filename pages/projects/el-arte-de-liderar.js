import Head from "next/head";
import elArteDeLiderar from "@/lib/case-studies/el-arte-de-liderar-data";

import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import QuestionBlock from "@/components/case-study/QuestionBlock";
import ConceptBlock from "@/components/case-study/ConceptBlock";
import InsightCallout from "@/components/case-study/InsightCallout";
import ContextSection from "@/components/case-study/ContextSection";
import DecisionsScroll from "@/components/case-study/DecisionsScroll";
import DesignProcess from "@/components/case-study/DesignProcess";
import ClosingStatement from "@/components/case-study/ClosingStatement";

// Sin MetricsRow — el impacto es cualitativo.
// Sin EvidenceGrid — todo el material visual está en DesignProcess.
// ConceptBlock ocupa el espacio que MetricsRow tiene en Emtelco —
// establece el argumento central antes del hallazgo.

const SECTIONS = [
  { id: "pregunta", label: "La pregunta" },
  { id: "concepto", label: "Concepto" },
  { id: "hallazgo", label: "El hallazgo" },
  { id: "contexto", label: "Contexto" },
  { id: "decisiones", label: "Decisiones" },
  { id: "proceso", label: "Proceso" },
  { id: "aprendizaje", label: "Aprendizaje" },
];

export default function ElArteDeLiderarCaseStudy() {
  return (
    <>
      <Head>
        <title>
          {elArteDeLiderar.hero.title} — {elArteDeLiderar.meta.cliente} · Roger
          Escobar
        </title>
        <meta
          name="description"
          content="Cómo cuestioné el modelo del e-learning corporativo diseñando una experiencia de aprendizaje basada en construcción, no en consumo."
        />
      </Head>

      <CaseStudyNav sections={SECTIONS} />

      <main className="overflow-x-hidden">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-20">
          <CaseStudyHero
            meta={elArteDeLiderar.meta}
            hero={elArteDeLiderar.hero}
          />
        </div>

        {/* Pregunta — full bleed */}
        <QuestionBlock id="pregunta" question={elArteDeLiderar.hero.question} />

        {/* Concepto — exclusivo de este caso, donde irían las métricas en Emtelco */}
        <div
          id="concepto"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ConceptBlock concept={elArteDeLiderar.concept} />
        </div>

        {/* Hallazgo — full bleed */}
        <InsightCallout
          id="hallazgo"
          text={elArteDeLiderar.insightCallout}
          scopeLine={elArteDeLiderar.scopeLine}
        />

        {/* Contexto */}
        <div
          id="contexto"
          className="max-w-3xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ContextSection context={elArteDeLiderar.context} />
        </div>

        {/* Decisiones */}
        <div
          id="decisiones"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DecisionsScroll decisions={elArteDeLiderar.decisions} />
        </div>

        {/* Proceso — los 4 sistemas de interacción */}
        <div
          id="proceso"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DesignProcess etapas={elArteDeLiderar.designProcess} />
        </div>

        {/* Aprendizaje */}
        <div
          id="aprendizaje"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ClosingStatement closing={elArteDeLiderar.closing} />
        </div>
      </main>
    </>
  );
}
