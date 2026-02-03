"use client";

import React from "react"

import { useState } from "react";
import {
  ArrowRight,
  MessageCircle,
  Mail,
  Instagram,
  Loader2,
  CheckCircle,
} from "lucide-react";
import Image from "next/image";

export function ContactSection() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setFormState("success");
    setTimeout(() => {
      setFormState("idle");
      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <section id="contato" className="relative bg-secondary/30 py-24">
      {/* Top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Info */}
          <div>
            <span className="mb-4 inline-block font-mono text-sm uppercase tracking-widest text-primary">
              [ Contato ]
            </span>
            <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Pronto para
              <br />
              <span className="text-primary">dominar o digital?</span>
            </h2>
            <p className="mb-10 max-w-md text-lg text-muted-foreground">
              Preencha o formulário ou entre em contato diretamente. Respondemos
              em até 24 horas.
            </p>

            {/* Contact Methods */}
            <div className="space-y-4">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">WhatsApp</div>
                  <div className="text-sm text-muted-foreground">
                    Resposta rápida
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </a>

              <a
                href="mailto:contato@drakvar.com"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">E-mail</div>
                  <div className="text-sm text-muted-foreground">
                    contato@drakvar.com
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </a>

              <a
                href="https://instagram.com/drakvar"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
                  <Instagram className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">Instagram</div>
                  <div className="text-sm text-muted-foreground">@drakvar</div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="relative rounded-2xl border border-border bg-card p-8">
            {/* Success overlay */}
            {formState === "success" && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-card/95 backdrop-blur">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">
                  Mensagem enviada!
                </h3>
                <p className="text-muted-foreground">
                  Entraremos em contato em breve.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Empresa
                </label>
                <input
                  type="text"
                  id="company"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Nome da empresa (opcional)"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Serviço de interesse
                </label>
                <select
                  id="service"
                  required
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Selecione um serviço</option>
                  <option value="landing">Landing Page</option>
                  <option value="site">Site Institucional</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="chatbot">Agente de IA / Chatbot</option>
                  <option value="pacote">Pacote Completo</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full resize-none rounded-lg border border-border bg-input px-4 py-3 text-foreground placeholder-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Conte um pouco sobre seu projeto..."
                />
              </div>

              <button
                type="submit"
                disabled={formState === "loading"}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-70"
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar Mensagem
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo-drakvar.jpeg"
              alt="Drakvar"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="text-lg font-bold tracking-wider text-foreground">
              DRAKVAR
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#servicos" className="transition-colors hover:text-primary">
              Serviços
            </a>
            <a href="#processo" className="transition-colors hover:text-primary">
              Processo
            </a>
            <a href="#resultados" className="transition-colors hover:text-primary">
              Resultados
            </a>
            <a href="#contato" className="transition-colors hover:text-primary">
              Contato
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground">
            © 2026 Drakvar. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
