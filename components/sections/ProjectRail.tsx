"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export type RailItem = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  status: string;
  image: string;
  url: string;
  href: string;
};

type Labels = { view: string; read: string; liveSite: string };

// One row of project "folders". On desktop the hovered or focused card widens and its screenshot
// slides out with two sheets fanning behind it; below lg every card is open in a swipeable row.
// The open/closed visuals live in globals.css (.rail-*), driven by data-active.
export function ProjectRail({ items, labels }: { items: RailItem[]; labels: Labels }) {
  const [active, setActive] = useState(0);

  return (
    <ul
      className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:h-[480px] lg:overflow-visible lg:px-0 lg:pb-0"
      data-lenis-prevent-touch
    >
      {items.map((p, i) => (
        <li
          key={p.slug}
          data-active={i === active}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          className="rail-card h-[460px] w-[82%] shrink-0 snap-start sm:w-[46%] lg:h-full lg:w-auto lg:min-w-0"
        >
          <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-colors hover:border-border-strong">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-border bg-surface-2">
              <div className="bg-dots absolute inset-0 opacity-60" />
              <span className="rail-sheet rail-sheet-a absolute bottom-0 left-1/2 aspect-[16/10] w-[74%] rounded-lg border border-border-strong bg-surface" />
              <span className="rail-sheet rail-sheet-b absolute bottom-0 left-1/2 aspect-[16/10] w-[74%] rounded-lg border border-border-strong bg-surface" />
              <div className="rail-shot absolute bottom-0 left-1/2 aspect-[16/10] w-[84%] overflow-hidden rounded-lg border border-border-strong bg-surface shadow-2xl">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 440px, 80vw"
                  className="rail-img object-cover object-top grayscale"
                />
              </div>
              {/* Folder lip the screenshots slide out of. */}
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-surface-2 to-transparent" />
              <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full border border-border bg-surface/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-fg backdrop-blur">
                <span className="rail-open-only">{p.status}</span>
                {/* Closed cards are narrow, so they keep only the lead signal, e.g. "1st Place". */}
                <span className="rail-closed-only">{p.status.split(" · ")[0]}</span>
              </span>
            </div>

            <div className="flex flex-col px-2 pb-1.5 pt-4">
              <h3 className="rail-title origin-left whitespace-nowrap text-3xl font-semibold tracking-tight text-fg">
                {/* The title link covers the whole card, so the card itself is the click target. */}
                <Link href={p.href} data-cursor="View" className="after:absolute after:inset-0 after:content-['']">
                  {p.name}
                </Link>
              </h3>
              <p className="rail-more mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm text-muted lg:w-[min(340px,60vw)]">{p.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted">
                <span className="truncate uppercase tracking-widest">
                  {p.category} · {p.year}
                </span>
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <span className="rail-open-only inline-flex items-center gap-1 text-fg">
                    {labels.read} <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                  <span className="rail-closed-only items-center gap-1 text-fg">
                    {labels.view} <ArrowRight className="size-3.5" />
                  </span>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rail-open-only relative z-10 inline-flex items-center gap-1 transition hover:text-fg"
                  >
                    {labels.liveSite} <ArrowUpRight className="size-3.5" />
                  </a>
                </span>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
