"use client";

import { useEffect, useRef, useState } from "react";
import { finePointer } from "@/lib/pointer";

const ITEMS = [
  "TANOM · 1ST PLACE AGRITECH",
  "11.7759° N · 124.8858° E",
  "KA-ANDAM · CATBALOGAN DRRM",
  "TEAM LOS CODIGOS",
  "SYNEED · CONNECTED CLASSROOMS",
  "REACT NATIVE · NEXT.JS",
  "SAMAR-AGOS · SMART WATER",
  "FIGMA SPEAKER · 2025 & 2026",
  "SUPABASE · POSTGIS",
  "SININGSUMPAY · LOCAL ART",
  "2,817 BLOCKS · 250M GIS",
  "MAPBOX · ARCORE · PYTHON",
  "BSIT · SAMAR STATE UNIV",
  "OFFLINE-FIRST · REAL COMMUNITIES",
  "RSCENE 2025 & 2026",
  "5 PRODUCTS SHIPPED",
  "TYPESCRIPT · TAILWIND",
  "OPEN TO INTERNSHIPS",
];

type Placement = { text: string; left: number; top: number; opacity: number };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Randomized background labels revealed inside the cursor spotlight glow. */
export function DiscoverLayer() {
  const ref = useRef<HTMLDivElement>(null);
  const [nodes, setNodes] = useState<Placement[]>([]);

  useEffect(() => {
    if (!finePointer() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cols = 3;
    const rows = 6;
    const cells: { r: number; c: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) cells.push({ r, c });
    }
    const shuffledCells = shuffle(cells);
    const shuffledItems = shuffle(ITEMS);

    setNodes(
      shuffledItems.map((text, idx) => {
        const cell = shuffledCells[idx];
        const xBase = (cell.c + 0.14 + Math.random() * 0.56) * (100 / cols);
        const yBase = 11 + (cell.r + 0.12 + Math.random() * 0.65) * (80 / rows);
        return {
          text,
          left: Number(Math.max(4, Math.min(72, xBase)).toFixed(1)),
          top: Number(Math.max(10, Math.min(90, yBase)).toFixed(1)),
          opacity: Number((0.32 + Math.random() * 0.28).toFixed(2)),
        };
      }),
    );

    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "-400px");
      el.style.setProperty("--my", "-400px");
    };

    parent.addEventListener("pointermove", onMove, { passive: true });
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (!nodes.length) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="discover-layer pointer-events-none absolute inset-0 -z-10 hidden select-none overflow-hidden font-mono text-xs uppercase tracking-[0.2em] text-fg sm:block"
    >
      {nodes.map((n) => (
        <span key={n.text} className="absolute whitespace-nowrap" style={{ left: `${n.left}%`, top: `${n.top}%`, opacity: n.opacity }}>
          {n.text}
        </span>
      ))}
    </div>
  );
}
