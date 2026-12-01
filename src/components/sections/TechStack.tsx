"use client";

import { Container } from "@/components/layout/Container";
import { motion } from "motion/react";
import { SiKotlin } from "react-icons/si";
import { LuLayers, LuWorkflow } from "react-icons/lu";

export interface TechStackProps {
  className?: string;
  id?: string;
  lang?: "en" | "id";
}

export function TechStack({ className, id = "stack", lang = "en" }: TechStackProps) {
  const copy =
    lang === "id"
      ? {
          eyebrow: "Kapabilitas Teknis",
          title: "Stack Teknologi Android",
          subtitle: "Perangkat dan pustaka yang saya gunakan sehari-hari untuk membangun aplikasi Android produksi.",
        }
      : {
          eyebrow: "Technical Capabilities",
          title: "Android Tech Stack",
          subtitle: "The core libraries, protocols, and tooling I use daily to ship production Android apps.",
        };

  const capabilities = [
    {
      category: lang === "id" ? "Fondasi Mobile" : "Mobile Foundation",
      headline: lang === "id" ? "Inti Android Modern" : "Modern Android Core",
      description:
        lang === "id"
          ? "Kotlin di lingkungan produksi, UI deklaratif Jetpack Compose, Coroutines, dan pengelolaan state reaktif."
          : "Production Kotlin, declarative UI with Jetpack Compose, Coroutines, and reactive state flows.",
      icon: <SiKotlin className="w-5 h-5 text-link" />,
      items: [
        { name: "Kotlin", detail: "Coroutines, Flow, DSLs" },
        { name: "Jetpack Compose", detail: "Custom Layouts, Canvas, M3" },
        { name: "Clean Architecture", detail: "Multi-module, Domain-driven" },
        { name: "Hilt & Koin", detail: "Modular Dependency Injection" },
      ],
    },
    {
      category: lang === "id" ? "Data & Perangkat" : "Data & Hardware",
      headline: lang === "id" ? "Persistensi, Peta & Printer" : "Persistence, Maps & Printing",
      description:
        lang === "id"
          ? "Sinkronisasi lokal Room, integrasi peta, komunikasi API GraphQL/REST, dan protokol printer termal."
          : "Offline-first Room persistence, Maps SDK integration, GraphQL/REST clients, and thermal printer protocols.",
      icon: <LuLayers className="w-5 h-5 text-link" />,
      items: [
        { name: "Printer SDK", detail: "ZPL, ESC/POS, CPCL" },
        { name: "Maps & Location", detail: "Field routing & tracking" },
        { name: "Room & GraphQL", detail: "Offline cache & Apollo sync" },
        { name: "Retrofit & Firebase", detail: "REST, Crashlytics, FCM" },
      ],
    },
    {
      category: lang === "id" ? "Alur Kerja" : "Engineering Workflow",
      headline: "VCS, CI/CD & Tooling",
      description:
        lang === "id"
          ? "Alur kerja Git di Azure, pipeline rilis CI/CD, optimasi build Gradle, dan perkakas harian Android."
          : "Azure Git workflows, CI/CD release pipelines, Gradle build optimization, and daily Android tooling.",
      icon: <LuWorkflow className="w-5 h-5 text-link" />,
      items: [
        { name: "VCS & CI/CD", detail: "Azure Repos & Pipelines" },
        {
          name: "Gradle Optimization",
          detail: lang === "id" ? "Build cache & konfigurasi modular" : "Build cache & modular config",
        },
        { name: "Android Studio & Postman", detail: "Profiler, Layout Inspector & API" },
        {
          name: "Jira, Confluence & Crashlytics",
          detail: lang === "id" ? "Sprint, dokumentasi & analitik crash" : "Sprints, docs & crash analytics",
        },
      ],
    },
  ];

  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 bg-page/50 ${className ?? ""}`}>
      <Container>
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-wider uppercase text-link mb-2">{copy.eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed">
            {copy.subtitle}
          </p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <motion.div
              key={cap.headline}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative p-7 sm:p-8 rounded-2xl border border-border/50 bg-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-secondary tracking-wide uppercase">{cap.category}</span>
                  <div className="p-2.5 rounded-xl bg-primary/5">
                    {cap.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-primary tracking-tight">{cap.headline}</h3>
                <p className="text-sm text-secondary mt-2 leading-relaxed">{cap.description}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-border/50 space-y-3">
                {cap.items.map((item) => (
                  <div key={item.name} className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-primary">{item.name}</span>
                    <span className="text-xs text-secondary">{item.detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
