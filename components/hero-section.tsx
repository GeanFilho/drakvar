"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Zap, Bot, Globe } from "lucide-react";

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-background"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
            transition: "transform 0.3s ease-out",
          }}
        />
      </div>

      {/* Glowing orb following cursor */}
      <div
        className="pointer-events-none absolute h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.4) 0%, transparent 70%)",
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
          transform: "translate(-50%, -50%)",
          transition: "left 0.2s ease-out, top 0.2s ease-out",
        }}
      />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-drakvar.jpeg"
            alt="Drakvar"
            width={48}
            height={48}
            className="rounded-lg"
          />
          <span className="text-xl font-bold tracking-wider text-foreground">
            DRAKVAR
          </span>
        </div>
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#servicos"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Serviços
          </a>
          <a
            href="#processo"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Processo
          </a>
          <a
            href="#resultados"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Resultados
          </a>
          <a
            href="#contato"
            className="group flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:gap-4"
          >
            Falar Agora
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[calc(100vh-100px)] flex-col items-center justify-center px-6 text-center">
        {/* Floating badges */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Globe className="h-3 w-3" /> Sites & Landing Pages
          </span>
          <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Bot className="h-3 w-3" /> Agentes de IA
          </span>
          <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Zap className="h-3 w-3" /> Automação WhatsApp
          </span>
        </div>

        {/* Main headline with glitch effect */}
        <h1 className="relative mb-6 max-w-5xl font-sans">
          <span className="block text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-8xl">
            Domine o
          </span>
          <span className="relative inline-block text-4xl font-bold leading-tight tracking-tight text-primary md:text-6xl lg:text-8xl">
            Digital
            <span
              className="absolute inset-0 animate-pulse text-4xl font-bold leading-tight tracking-tight text-primary opacity-50 blur-sm md:text-6xl lg:text-8xl"
              aria-hidden="true"
            >
              Digital
            </span>
          </span>
          <span className="block text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-8xl">
            com IA
          </span>
        </h1>

        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Criamos presença digital que converte e automatizamos seu atendimento
          com inteligência artificial.{" "}
          <span className="text-foreground">24/7. Sem pausas.</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#contato"
            className="group relative overflow-hidden rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Quero Escalar Meu Negócio
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-0" />
          </a>
          <a
            href="#servicos"
            className="rounded-full border border-border px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-primary hover:text-primary"
          >
            Ver Serviços
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-border/50 pt-10 md:grid-cols-4">
          {[
            { value: "+150", label: "Projetos Entregues" },
            { value: "44%", label: "PMEs já usam IA" },
            { value: "24/7", label: "Atendimento Ativo" },
            { value: "3x", label: "Mais Conversões" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-primary md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-primary/50 p-1">
          <div className="h-2 w-1 animate-pulse rounded-full bg-primary" />
        </div>
      </div>
    </section>
  );
}
