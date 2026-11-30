"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { openChat } from "@/lib/chat";
import { getContent } from "@/lib/localized";
import { useLang } from "@/lib/useLang";
import { introDelay } from "@/lib/intro";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { HyperText } from "@/components/ui/HyperText";
import { Spotlight } from "@/components/ui/Spotlight";
import { Magnetic } from "@/components/motion/Magnetic";
import { TiltCard } from "@/components/motion/TiltCard";
import { DiscoverLayer } from "./DiscoverLayer";

const ease = [0.22, 1, 0.36, 1] as const;
const item = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: delay + introDelay(), ease },
});
const slide = (delay: number) => ({
  initial: { y: 16 },
  animate: { y: 0 },
  transition: { duration: 0.75, delay: delay + introDelay(), ease },
});

export function Hero() {
  const { lang, t } = useLang();
  const { profile } = getContent(lang);
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={section} className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden pb-20 pt-28">
      <div className="bg-dots absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_76%)]" />
      <Spotlight />
      <DiscoverLayer />

      {/* Slow rotating orbital hairline rings centered behind the portrait */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-40">
        <svg className="size-[360px] text-border-strong sm:size-[560px] motion-safe:animate-[spin_64s_linear_infinite]" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 6" />
          <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="0.5" className="text-border" />
        </svg>
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 opacity-30">
        <svg className="size-[300px] text-muted sm:size-[440px] motion-safe:animate-[spin_48s_linear_infinite_reverse]" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="175" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 10" />
        </svg>
      </div>

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6"
      >
        <motion.div {...item(0.06)} className="flex items-center justify-center gap-4">
          <span aria-hidden className="hidden h-px w-10 bg-gradient-to-r from-transparent to-border-strong sm:block" />
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            <span className="inline-flex items-center gap-2 text-fg">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-fg/60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-fg" />
              </span>
              {profile.status}
            </span>
            <span aria-hidden className="text-faint">/</span>
            <span>{profile.location}</span>
          </p>
          <span aria-hidden className="hidden h-px w-10 bg-gradient-to-l from-transparent to-border-strong sm:block" />
        </motion.div>

        <motion.h1 {...slide(0.14)} className="mt-5 font-semibold leading-[0.9] tracking-tighter">
          <HyperText
            text="JHON MANUEL"
            delay={introDelay() * 1000}
            className="text-gradient inline-block text-5xl sm:text-7xl md:text-8xl"
          />
          <span className="sr-only"> Igdalino</span>
        </motion.h1>

        {/* Centered 3D Tilt Portrait Card */}
        <motion.div {...item(0.24)} className="relative mt-6 w-full max-w-[235px] sm:max-w-[270px]">
          <span aria-hidden className="pointer-events-none absolute -left-2 -top-2 size-3 border-l border-t border-border-strong" />
          <span aria-hidden className="pointer-events-none absolute -right-2 -top-2 size-3 border-r border-t border-border-strong" />
          <span aria-hidden className="pointer-events-none absolute -bottom-2 -left-2 size-3 border-b border-l border-border-strong" />
          <span aria-hidden className="pointer-events-none absolute -bottom-2 -right-2 size-3 border-b border-r border-border-strong" />

          <TiltCard max={7} className="group relative overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 shadow-2xl">
            <BorderBeam size={140} />
            <div className="portrait-plate halftone relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src={profile.photo}
                alt={`${t.about.portrait} ${profile.name}`}
                fill
                priority
                sizes="(min-width: 640px) 270px, 235px"
                className="object-cover object-top grayscale contrast-125 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.035]"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1 font-mono text-xs text-muted">
              <span className="text-fg">IGDALINO</span>
              <span>BSIT · SSU</span>
            </div>
          </TiltCard>
        </motion.div>

        <motion.p
          {...item(0.34)}
          className="mt-6 flex flex-wrap justify-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          {profile.roles.map((r, i) => (
            <span key={r} className="flex items-center gap-2.5">
              {i > 0 && <span className="text-faint">/</span>}
              <span className="text-fg">{r}</span>
            </span>
          ))}
        </motion.p>

        <motion.div {...item(0.42)} className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-fg transition hover:opacity-90"
            >
              {t.hero.viewProjects}
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => openChat()}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm text-fg transition hover:border-fg"
            >
              <Sparkles className="size-3.5" />
              {t.hero.askAssistant}
            </button>
          </Magnetic>
        </motion.div>

        <motion.p {...item(0.52)} className="mt-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-xs text-muted">
          {t.hero.press} <kbd className="rounded border border-border px-1.5 py-0.5 text-[10px] text-fg">Ctrl/⌘ K</kbd> {t.hero.toNavigate}
        </motion.p>
      </motion.div>

      <motion.a
        href="#about"
        aria-label={t.hero.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 + introDelay() }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition hover:text-fg"
      >
        {t.hero.scroll}
        <ArrowDown className="size-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
}
