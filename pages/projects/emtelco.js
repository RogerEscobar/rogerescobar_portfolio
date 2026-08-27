import Head from "next/head";
import emtelco from "@/lib/case-studies/emtelco-data";

import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import QuestionBlock from "@/components/case-study/QuestionBlock";
import MetricsRow from "@/components/case-study/MetricsRow";
import InsightCallout from "@/components/case-study/InsightCallout";
import ContextSection from "@/components/case-study/ContextSection";
import DecisionsScroll from "@/components/case-study/DecisionsScroll";
import DesignProcess from "@/components/case-study/DesignProcess";
import EvidenceGrid from "@/components/case-study/EvidenceGrid";
import ClosingStatement from "@/components/case-study/ClosingStatement";

// Ritmo de espaciado:
// - Wrappers de sección: py-20 md:py-28 (80px / 112px)
// - QuestionBlock e InsightCallout controlan su propio py internamente
//   porque son full-bleed — su color de fondo necesita llenar todo el ancho
// - scroll-mt-24 (96px) en cada wrapper: compensa el navbar fijo al hacer
//   scroll programático desde el CaseStudyNav

const SECTIONS = [
  { id: "pregunta", label: "La pregunta" },
  { id: "resultados", label: "Resultados" },
  { id: "hallazgo", label: "El hallazgo" },
  { id: "contexto", label: "Contexto" },
  { id: "decisiones", label: "Decisiones" },
  { id: "proceso", label: "Proceso" },
  { id: "evidencia", label: "Evidencia" },
  { id: "aprendizaje", label: "Aprendizaje" },
];

export default function EmtelcoCaseStudy() {
  return (
    <>
      <Head>
        <title>
          {emtelco.hero.eyebrow} — {emtelco.meta.cliente} · Roger Escobar
        </title>
        <meta
          name="description"
          content="Cómo transformé la biblioteca de conocimiento de Emtelco de un modelo jerárquico a una herramienta de consulta operativa."
        />
      </Head>

      <CaseStudyNav sections={SECTIONS} />

      <main className="overflow-x-hidden">
        {/* Hero — sin id en el nav, es la entrada */}
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-20">
          <CaseStudyHero meta={emtelco.meta} hero={emtelco.hero} />
        </div>

        {/* Pregunta — full bleed, id y scrollMarginTop en el componente */}
        <QuestionBlock id="pregunta" question={emtelco.hero.question} />

        {/* Métricas */}
        <div
          id="resultados"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <MetricsRow metrics={emtelco.metrics} criterio={emtelco.criterio} />
        </div>

        {/* Hallazgo — full bleed */}
        <InsightCallout
          id="hallazgo"
          text={emtelco.insightCallout}
          scopeLine={emtelco.scopeLine}
        />

        {/* Contexto */}
        <div
          id="contexto"
          className="max-w-3xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ContextSection context={emtelco.context} />
        </div>

        {/* Decisiones */}
        <div
          id="decisiones"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DecisionsScroll decisions={emtelco.decisions} />
        </div>

        {/* Proceso */}
        <div
          id="proceso"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DesignProcess etapas={emtelco.designProcess} />
        </div>

        {/* Evidencia */}
        <div
          id="evidencia"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <EvidenceGrid evidence={emtelco.evidence} />
        </div>

        {/* Aprendizaje */}
        <div
          id="aprendizaje"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ClosingStatement closing={emtelco.closing} />
        </div>
      </main>
    </>
  );
}
