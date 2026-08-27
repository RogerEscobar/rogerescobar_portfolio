import Head from "next/head";
import kioscos from "@/lib/case-studies/kioscos-data";

import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import QuestionBlock from "@/components/case-study/QuestionBlock";
import MetricsRow from "@/components/case-study/MetricsRow";
import InsightCallout from "@/components/case-study/InsightCallout";
import ContextSection from "@/components/case-study/ContextSection";
import ActorsMap from "@/components/case-study/ActorsMap";
import DecisionsScroll from "@/components/case-study/DecisionsScroll";
import DesignProcess from "@/components/case-study/DesignProcess";
import ClosingStatement from "@/components/case-study/ClosingStatement";

const SECTIONS = [
  { id: "pregunta", label: "La pregunta" },
  { id: "resultados", label: "Resultados" },
  { id: "hallazgo", label: "El hallazgo" },
  { id: "contexto", label: "Contexto" },
  { id: "actores", label: "Actores" },
  { id: "decisiones", label: "Decisiones" },
  { id: "proceso", label: "Proceso" },
  { id: "aprendizaje", label: "Aprendizaje" },
];

export default function KioscosCaseStudy() {
  return (
    <>
      <Head>
        <title>
          {kioscos.hero.eyebrow} — {kioscos.meta.cliente} · Roger Escobar
        </title>
        <meta
          name="description"
          content="Diseño del concepto de kiosco de autoatención en carnes para el formato Éxito WOW y Carulla Fresh Market."
        />
      </Head>

      <CaseStudyNav sections={SECTIONS} />

      <main className="overflow-x-hidden">
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16 md:pt-32 md:pb-20">
          <CaseStudyHero meta={kioscos.meta} hero={kioscos.hero} />
        </div>

        <QuestionBlock id="pregunta" question={kioscos.hero.question} />

        <div
          id="resultados"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <MetricsRow metrics={kioscos.metrics} criterio={kioscos.criterio} />
        </div>

        <InsightCallout
          id="hallazgo"
          text={kioscos.insightCallout}
          scopeLine={kioscos.scopeLine}
        />

        <div
          id="contexto"
          className="max-w-3xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ContextSection context={kioscos.context} />
        </div>

        <div
          id="actores"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ActorsMap actores={kioscos.actores} />
        </div>

        <div
          id="decisiones"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DecisionsScroll decisions={kioscos.decisions} />
        </div>

        <div
          id="proceso"
          className="max-w-4xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <DesignProcess etapas={kioscos.designProcess} />
        </div>

        <div
          id="aprendizaje"
          className="max-w-5xl mx-auto px-6 py-20 md:py-28 scroll-mt-24">
          <ClosingStatement closing={kioscos.closing} />
        </div>
      </main>
    </>
  );
}
