"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 300,
    suffix: "%",
    label: "Aumento em conversões",
    description: "Média de melhoria com landing pages otimizadas",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Atendimento ativo",
    description: "Seus agentes de IA nunca dormem",
  },
  {
    value: 80,
    suffix: "%",
    label: "Redução de custos",
    description: "Em atendimento ao cliente com automação",
  },
  {
    value: 3,
    suffix: "x",
    label: "Mais leads qualificados",
    description: "Com chatbots que filtram e segmentam",
  },
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function ResultsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="resultados" ref={sectionRef} className="relative bg-background py-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-primary">
            [ Resultados ]
          </span>
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Números que{" "}
            <span className="text-primary">transformam negócios</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Hover glow */}
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative">
                {/* Number */}
                <div className="mb-4 text-5xl font-bold text-primary">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    inView={inView}
                  />
                </div>

                {/* Label */}
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial / Social Proof */}
        <div className="mt-16 rounded-2xl border border-primary/20 bg-primary/5 p-8 md:p-12">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="flex-1">
              <blockquote className="mb-6 text-2xl font-medium leading-relaxed text-foreground md:text-3xl">
                {"\"A Drakvar entregou em 2 semanas o que outras agências prometiam em 3 meses. E o chatbot? Revolucionou nosso atendimento.\""}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                  M
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Marina Santos
                  </div>
                  <div className="text-sm text-muted-foreground">
                    CEO, TechStart Brasil
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-xl bg-card p-6 text-center">
              <div className="mb-2 text-5xl font-bold text-primary">+320%</div>
              <div className="text-sm text-muted-foreground">
                Aumento em vendas
                <br />
                após implementação
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
