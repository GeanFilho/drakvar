"use client";

import { useState } from "react";
import { Search, Lightbulb, Code, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Imersão",
    description:
      "Entendemos profundamente seu negócio, mercado e objetivos. Analisamos concorrentes e identificamos oportunidades.",
    detail: "Reunião de briefing + análise de mercado",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Estratégia",
    description:
      "Criamos a arquitetura da solução. Fluxos de automação, wireframes e toda a jornada do seu cliente.",
    detail: "Protótipo + fluxograma de automação",
  },
  {
    number: "03",
    icon: Code,
    title: "Criação",
    description:
      "Desenvolvemos com as melhores tecnologias. Design responsivo, código limpo e IA configurada sob medida.",
    detail: "Desenvolvimento + treinamento da IA",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Lançamento",
    description:
      "Publicamos, testamos e otimizamos. Acompanhamento próximo nas primeiras semanas para ajustes finos.",
    detail: "Go-live + suporte intensivo",
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="processo" className="relative bg-secondary/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-20 text-center">
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-primary">
            [ Processo ]
          </span>
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Do briefing ao{" "}
            <span className="relative">
              go-live
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 10C50 2 150 2 198 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="text-primary"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* Process Steps - Interactive */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Steps list */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;

              return (
                <div
                  key={step.number}
                  className={`group relative cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 ${
                    isActive
                      ? "border-primary bg-card"
                      : "border-transparent bg-card/50 hover:border-border"
                  }`}
                  onClick={() => setActiveStep(index)}
                  onKeyDown={(e) => e.key === "Enter" && setActiveStep(index)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                >
                  {/* Progress bar */}
                  <div
                    className={`absolute bottom-0 left-0 h-1 bg-primary transition-all duration-700 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />

                  <div className="flex items-center gap-6 p-6">
                    {/* Number */}
                    <div
                      className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl font-mono text-2xl font-bold transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {step.number}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-1 flex items-center gap-3">
                        <Icon
                          className={`h-5 w-5 transition-colors ${
                            isActive ? "text-primary" : "text-muted-foreground"
                          }`}
                        />
                        <h3 className="text-xl font-bold text-foreground">
                          {step.title}
                        </h3>
                      </div>
                      <p
                        className={`text-sm transition-all duration-300 ${
                          isActive
                            ? "text-muted-foreground"
                            : "line-clamp-1 text-muted-foreground/70"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active step detail */}
          <div className="relative flex items-center justify-center rounded-2xl border border-border bg-card p-8 lg:p-12">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary blur-3xl" />
              <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-primary blur-3xl" />
            </div>

            <div className="relative text-center">
              {/* Large number */}
              <div className="mb-6 font-mono text-8xl font-bold text-primary/20 md:text-9xl">
                {steps[activeStep].number}
              </div>

              {/* Icon */}
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary">
                {(() => {
                  const ActiveIcon = steps[activeStep].icon;
                  return <ActiveIcon className="h-10 w-10 text-primary-foreground" />;
                })()}
              </div>

              {/* Title */}
              <h3 className="mb-4 text-3xl font-bold text-foreground">
                {steps[activeStep].title}
              </h3>

              {/* Description */}
              <p className="mb-6 text-lg text-muted-foreground">
                {steps[activeStep].description}
              </p>

              {/* Detail badge */}
              <span className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                {steps[activeStep].detail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
