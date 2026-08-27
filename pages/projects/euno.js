import Head from "next/head";
import euno from "@/lib/case-studies/euno-data";

import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import QuestionBlock from "@/components/case-study/QuestionBlock";
import MetricsRow from "@/components/case-study/MetricsRow";
import InsightCallout from "@/components/case-study/InsightCallout";
import ContextSection from "@/components/case-study/ContextSection";
import DecisionsScroll from "@/components/case-study/DecisionsScroll";
import SystemChecklist from "@/components/case-study/SystemChecklist";
import DesignProcess from "@/components/case-study/DesignProcess";
import ClosingStatement from "@/components/case-study/ClosingStatement";

// Secciones propias de este caso.
// "sistema" reemplaza "evidencia" — el checklist es la evidencia
// del producto en este caso, no imágenes de interfaz.

const SECTIONS = [
  { id: "pregunta", label: "La pregunta" },
  { id: "resultados", label: "Resultados" },
  { id: "hallazgo", label: "El hallazgo" },
  { id: "contexto", label: "Contexto" },
  { id: "decisiones", label: "Decisiones" },
  { id: "sistema", label: "El sistema" },
  { id: "proceso", label: "Proceso" },
  { id: "aprendizaje", label: "Aprendizaje" },
];

export default function EunoCaseStudy() {
  return (
    <>
      <Head>
        <title>{euno.hero.title} · Roger Escobar</title>
        <meta
          name="description"
          content="Cómo diseñé un sistema de producción audiovisual para que múltiples motion designers trabajaran en paralelo sin perder unidad visual."
        />
      </Head>

      <CaseStudyNav sections={SECTIONS} />

      <main className="overflow-x-hidden">
        {/* Hero */}
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-20">
          <CaseStudyHero meta={euno.meta} hero={euno.hero} />
        </div>

        {/* Pregunta — full bleed */}
        <QuestionBlock id="pregunta" question={euno.hero.question} />

        {/* Resultados */}
        <div
          id="resultados"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <MetricsRow metrics={euno.metrics} criterio={euno.criterio} />
        </div>

        {/* Hallazgo — full bleed */}
        <InsightCallout
          id="hallazgo"
          text={euno.insightCallout}
          scopeLine={euno.scopeLine}
        />

        {/* Contexto */}
        <div
          id="contexto"
          className="max-w-3xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ContextSection context={euno.context} />
        </div>

        {/* Decisiones */}
        <div
          id="decisiones"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DecisionsScroll decisions={euno.decisions} />
        </div>

        {/* El sistema — checklist del paquete gráfico */}
        <div
          id="sistema"
          className="max-w-3xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <SystemChecklist checklist={euno.checklist} />
        </div>

        {/* Proceso — cómo se llegó a las decisiones */}
        <div
          id="proceso"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DesignProcess etapas={euno.designProcess} />
        </div>

        {/* Aprendizaje */}
        <div
          id="aprendizaje"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ClosingStatement closing={euno.closing} />
        </div>
      </main>
    </>
  );
}
