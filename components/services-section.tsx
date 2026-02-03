"use client";

import { useState } from "react";
import {
  Globe,
  Bot,
  MessageSquare,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "landing",
    icon: Globe,
    title: "Landing Pages & Sites",
    subtitle: "Alta Conversão",
    description:
      "Páginas que capturam leads e vendem. Design mobile-first com SEO otimizado.",
    features: [
      "Landing pages para anúncios",
      "Sites institucionais",
      "E-commerce (Shopify, WooCommerce)",
      "Otimização mobile-first",
      "SEO básico/on-page",
    ],
    price: "R$ 3k–15k",
    priceLabel: "+ manutenção mensal",
    color: "from-cyan-500 to-teal-500",
  },
  {
    id: "ai",
    icon: Bot,
    title: "Agentes de IA",
    subtitle: "WhatsApp + Instagram",
    description:
      "Chatbots inteligentes que atendem, qualificam e convertem 24 horas por dia.",
    features: [
      "Atendimento 24/7 automatizado",
      "Qualificação de leads",
      "Agendamento automático",
      "Suporte pós-venda",
      "Recuperação de carrinho",
    ],
    price: "R$ 500–5k",
    priceLabel: "/mês por volume",
    color: "from-teal-500 to-cyan-400",
  },
];

export function ServicesSection() {
  const [activeService, setActiveService] = useState("landing");
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  return (
    <section id="servicos" className="relative bg-background py-24">
      {/* Section divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-primary">
              [ Serviços ]
            </span>
            <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Duas frentes.
              <br />
              <span className="text-primary">Um objetivo.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg text-muted-foreground">
            Presença digital que atrai e automação que converte. Tudo o que seu
            negócio precisa para escalar.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = activeService === service.id;

            return (
              <div
                key={service.id}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-500 ${
                  isActive
                    ? "border-primary bg-card"
                    : "border-border bg-card/50 hover:border-primary/50"
                }`}
                onClick={() => setActiveService(service.id)}
                onKeyDown={(e) => e.key === "Enter" && setActiveService(service.id)}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
              >
                {/* Glow effect */}
                <div
                  className={`absolute -inset-px rounded-2xl bg-gradient-to-r opacity-0 blur transition-opacity duration-500 ${service.color} ${
                    isActive ? "opacity-20" : "group-hover:opacity-10"
                  }`}
                />

                <div className="relative p-8">
                  {/* Header */}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${service.color}`}
                      >
                        <Icon className="h-7 w-7 text-background" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">
                          {service.title}
                        </h3>
                        <p className="text-sm text-primary">{service.subtitle}</p>
                      </div>
                    </div>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${isActive ? "rotate-90" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mb-6 text-muted-foreground">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div
                    className={`space-y-3 overflow-hidden transition-all duration-500 ${
                      isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    {service.features.map((feature, index) => (
                      <div
                        key={feature}
                        className={`flex items-center gap-3 rounded-lg p-3 transition-all ${
                          hoveredFeature === index
                            ? "bg-primary/10"
                            : "bg-secondary/50"
                        }`}
                        onMouseEnter={() => setHoveredFeature(index)}
                        onMouseLeave={() => setHoveredFeature(null)}
                      >
                        <CheckCircle2
                          className={`h-5 w-5 transition-colors ${
                            hoveredFeature === index
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price */}
                  <div
                    className={`mt-6 flex items-baseline gap-2 border-t border-border pt-6 transition-all duration-500 ${
                      isActive ? "opacity-100" : "opacity-70"
                    }`}
                  >
                    <span className="text-3xl font-bold text-primary">
                      {service.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {service.priceLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom features grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Zap,
              title: "Entrega Rápida",
              desc: "Projetos em semanas, não meses",
            },
            {
              icon: TrendingUp,
              title: "Escalável",
              desc: "Cresce junto com seu negócio",
            },
            {
              icon: Clock,
              title: "Suporte Contínuo",
              desc: "Manutenção e atualizações",
            },
            {
              icon: MessageSquare,
              title: "Omnichannel",
              desc: "WhatsApp + Instagram + Site",
            },
          ].map((item) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card/50 p-4 transition-all hover:border-primary/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ItemIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">{item.title}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
