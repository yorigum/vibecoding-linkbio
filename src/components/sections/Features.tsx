"use client";

import { Container } from "@/components/layout/Container";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { FiCpu, FiLayers, FiShield, FiCheckCircle } from "react-icons/fi";

export interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
  highlights?: string[];
}

export interface FeaturesProps {
  className?: string;
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  items?: FeatureItem[];
}

function renderIcon(icon?: string) {
  switch (icon) {
    case "code":
      return <FiCpu className="w-5 h-5 text-link" />;
    case "cloud":
      return <FiShield className="w-5 h-5 text-link" />;
    case "layers":
    default:
      return <FiLayers className="w-5 h-5 text-link" />;
  }
}

export function Features({
  className,
  id = "services",
  eyebrow = "Core Engineering",
  title = "What I Build on Android",
  subtitle = "Practical mobile architecture focused on modular code, responsive Compose UI, and hardware or location integrations.",
  items = [],
}: FeaturesProps) {
  if (!items || items.length === 0) return null;

  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-24", className)}>
      <Container>
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-wider uppercase text-link mb-2">{eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base text-secondary leading-relaxed">{subtitle}</p>
        </motion.header>

        <div className="divide-y divide-border/60 border-y border-border/60">
          {items.map((pillar) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/5 text-link shrink-0">
                  {renderIcon(pillar.icon)}
                </div>
                <h3 className="text-xl font-bold tracking-tight text-primary pt-1.5">
                  {pillar.title}
                </h3>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm sm:text-base leading-relaxed text-secondary">
                  {pillar.description}
                </p>

                {pillar.highlights && pillar.highlights.length > 0 && (
                  <ul className="flex flex-wrap gap-2.5 list-none">
                    {pillar.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-card px-3 py-1.5 text-xs text-secondary"
                      >
                        <FiCheckCircle className="w-3.5 h-3.5 text-link shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
