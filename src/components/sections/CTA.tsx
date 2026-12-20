"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export interface CTAProps {
  className?: string;
  id?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  copyEmailLabel?: string;
  copiedLabel?: string;
}

export function CTA({
  className,
  id = "cta",
  title,
  subtitle,
  primaryCtaLabel = "Email Me",
  primaryCtaHref = "mailto:yoriworks@gmail.com?subject=Android%20Engineering%20Inquiry",
  secondaryCtaLabel = "Connect on LinkedIn",
  secondaryCtaHref = "https://linkedin.com/in/yorigum",
  copyEmailLabel = "Copy yoriworks@gmail.com",
  copiedLabel = "Email copied",
}: CTAProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("yoriworks@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-24 bg-page/30", className)}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-8 sm:p-14"
        >
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl leading-[1.1]">
              {title}
            </h2>
            <p className="mt-6 text-lg text-secondary leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button
                href={primaryCtaHref}
                variant="primary"
                className="h-12 px-7 rounded-full"
              >
                <FiMail className="h-4 w-4" />
                <span>{primaryCtaLabel}</span>
              </Button>
              <Button
                href={secondaryCtaHref}
                variant="outline"
                className="h-12 px-6 rounded-full"
                target="_blank"
              >
                {secondaryCtaLabel}
              </Button>
              <Button
                variant="ghost"
                className="h-12 px-5 rounded-full border border-border/50"
                onClick={handleCopyEmail}
              >
                {copied ? <FiCheck className="h-4 w-4 text-success" /> : <FiCopy className="h-4 w-4" />}
                <span aria-live="polite">{copied ? copiedLabel : copyEmailLabel}</span>
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
