import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/lib/content";
import { dict } from "@/lib/dict";
import { localePath, type Lang } from "@/lib/i18n";
import { getContent } from "@/lib/localized";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const paper = "folder-paper absolute left-[7%] top-[4%] aspect-[4/3] w-[72%] origin-bottom overflow-hidden rounded-md border border-border-strong";

// A dark sheet with a doc icon, a label and a few placeholder lines, like a page in the folder.
function Sheet({ className, label }: { className: string; label: string }) {
  return (
    <div className={`${paper} ${className} bg-surface p-2.5`} aria-hidden>
      <p className="flex items-center gap-1.5 truncate font-mono text-[10px] text-fg/80">
        <FileText className="size-3 shrink-0" aria-hidden /> {label}
      </p>
      <div className="mt-2.5 space-y-1.5" aria-hidden>
        <div className="h-1 w-4/5 rounded-full bg-fg/15" />
        <div className="h-1 w-3/5 rounded-full bg-fg/10" />
        <div className="h-1 w-2/3 rounded-full bg-fg/10" />
      </div>
    </div>
  );
}

export function Projects({ lang }: { lang: Lang }) {
  const { projects } = getContent(lang);
  const t = dict[lang];

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <div className="relative">
        <SectionHeader
          index="02"
          label={t.sections.projects.label}
          title={t.sections.projects.title}
          description={t.sections.projects.description}
        />
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-12 right-0 hidden items-center gap-1 font-mono text-xs text-muted transition hover:text-fg md:bottom-16 md:inline-flex"
        >
          GitHub <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-5">
        {projects.map((p, i) => {
          const href = localePath(lang, `/projects/${p.slug}`);
          return (
            <li key={p.slug} className="folder relative">
              <Reveal delay={i * 0.06}>
              <Link href={href} data-cursor="Open" className="relative block aspect-[5/4] rounded-xl">
                {/* Back of the folder, with its tab. */}
                <div className="absolute left-0 top-0 h-[14%] w-[44%] rounded-t-lg border border-b-0 border-border bg-surface-2" />
                <div className="absolute inset-x-0 bottom-0 top-[12%] rounded-xl rounded-tl-none border border-border bg-surface-2" />

                <Sheet className="folder-paper-a" label={p.name} />
                <Sheet className="folder-paper-b" label={p.status} />
                <div className={`${paper} folder-paper-c bg-surface shadow-xl`}>
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 160px, (min-width: 768px) 25vw, 36vw" className="folder-img object-cover object-top grayscale" />
                </div>

                {/* Front of the folder: the papers slide up out from behind it. */}
                <div className="folder-front absolute inset-x-0 bottom-0 flex h-[62%] items-end justify-between gap-2 rounded-xl border border-border-strong/70 bg-surface/75 p-2.5 sm:p-3 shadow-[0_-8px_24px_rgb(0_0_0/0.25)] backdrop-blur-md">
                  <h3 className="min-w-0 truncate text-base font-semibold leading-tight tracking-tight text-fg sm:text-lg">
                    {p.name}
                  </h3>
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-fg text-bg" aria-hidden>
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>

              <div className="mt-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-1 text-xs">
                <span className="min-w-0 truncate text-muted">{p.category}</span>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex shrink-0 items-center gap-1 text-fg transition hover:opacity-70"
                >
                  {t.projects.liveSite} <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              {/* Same target as the folder, so it stays out of the tab order and the accessibility tree. */}
              <Link href={href} tabIndex={-1} aria-hidden className="folder-more mt-2 inline-flex items-center gap-1 text-xs text-fg">
                {t.projects.read} <ArrowUpRight className="size-3.5" />
              </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
