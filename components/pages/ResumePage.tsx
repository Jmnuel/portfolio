import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "@/lib/content";
import { dict } from "@/lib/dict";
import { alternates, localePath, type Lang } from "@/lib/i18n";
import { getContent } from "@/lib/localized";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ResumeActions } from "@/components/resume/ResumeActions";

export function resumeMetadata(lang: Lang): Metadata {
  const r = dict[lang].resume;
  return {
    title: r.title,
    description: r.description,
    alternates: alternates("/resume", lang),
  };
}

function cleanUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

/** Print-friendly bilingual resume generated directly from portfolio content. */
export function ResumePage({ lang }: { lang: Lang }) {
  const { profile, education, experience, projects, uses } = getContent(lang);
  const r = dict[lang].resume;
  const heading =
    "font-mono text-xs uppercase tracking-[0.2em] text-muted print:border-b print:border-border print:pb-1.5";
  const linkClass = "underline decoration-border-strong underline-offset-4 transition hover:text-fg";

  return (
    <>
      <Nav home={false} />
      <main id="main" className="mx-auto min-h-dvh max-w-4xl px-4 pb-24 pt-32 sm:px-6 print:min-h-0 print:max-w-none print:p-0">
        <header className="border-b border-border pb-8 print:pb-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{r.eyebrow}</p>
            <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg">
              {profile.status}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-gradient text-4xl font-semibold tracking-tighter md:text-5xl print:text-3xl print:tracking-tight">
                {profile.name}
              </h1>
              <p className="mt-2 text-sm text-muted print:font-medium">{profile.roles.join(" · ")}</p>
            </div>
            <ResumeActions />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-muted print:mt-2">
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>
            <span aria-hidden="true">·</span>
            <a href={siteUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {cleanUrl(siteUrl)}
            </a>
            {profile.links.github && (
              <>
                <span aria-hidden="true">·</span>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {cleanUrl(profile.links.github)}
                </a>
              </>
            )}
            <span aria-hidden="true">·</span>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {cleanUrl(profile.links.linkedin).replace(/^www\./, "")}
            </a>
          </div>
        </header>

        <section className="mt-10 print:mt-4">
          <h2 className={heading}>{r.sections.summary}</h2>
          <p className="mt-3 max-w-3xl text-pretty text-sm leading-relaxed text-fg/90 print:mt-2 print:max-w-none print:leading-snug">{profile.bio}</p>
        </section>

        <section className="mt-12 print:mt-4">
          <h2 className={heading}>{r.sections.experience}</h2>
          <div className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface print:mt-2 print:divide-y-0 print:space-y-2 print:rounded-none print:border-0 print:bg-transparent">
            {experience.map((item, i) => (
              <article
                key={item.title + item.org}
                // The last entry repeats Education, so print skips it.
                className={`${i === experience.length - 1 ? "print:hidden " : ""}grid grid-cols-1 gap-2 p-5 sm:grid-cols-[160px_1fr] sm:gap-6 print:break-inside-avoid print:gap-3 print:p-0 print:sm:grid-cols-[140px_1fr]`}
              >
                <p className="pt-0.5 font-mono text-xs text-muted">{item.period}</p>
                <div>
                  <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-muted">{item.org}</p>
                  <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted print:mt-0.5 print:leading-snug">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 print:hidden">
          <h2 className={heading}>{r.sections.projects}</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-3">
            {projects.map((p) => (
              <article
                key={p.slug}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 print:break-inside-avoid print:rounded-lg print:p-3.5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold tracking-tight text-fg">{p.name}</h3>
                    <span className="font-mono text-xs text-muted">{p.year}</span>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {p.role} · {p.status}
                  </p>
                  <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
                <div className="mt-3.5">
                  <ul className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg print:bg-transparent">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {cleanUrl(p.url)}
                    </a>
                    <Link href={localePath(lang, `/projects/${p.slug}`)} className={`${linkClass} print:hidden`}>
                      {r.labels.caseStudy}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 print:hidden">
          <h2 className={heading}>{r.sections.education}</h2>
          <article className="mt-5 rounded-2xl border border-border bg-surface p-5 print:mt-3 print:break-inside-avoid print:rounded-lg print:p-3.5">
            <h3 className="text-sm font-semibold text-fg">{education.course}</h3>
            <p className="mt-1 text-sm text-muted">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">{education.place}</p>
          </article>
        </section>

        <section className="mt-12 print:hidden">
          <h2 className={heading}>{r.sections.skills}</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 print:mt-3 print:grid-cols-2 print:gap-2.5">
            {uses
              .filter((g) => g.items.length)
              .map((g) => (
                <div key={g.group} className="rounded-2xl border border-border bg-surface p-4 print:break-inside-avoid print:rounded-lg print:p-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">{g.group}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg">{g.items.map((it) => it.name).join(" · ")}</p>
                </div>
              ))}
          </div>
        </section>
        {/* Print only: a compact one-page version of the sections above. */}
        <div className="hidden print:block">
          <section className="mt-4 break-inside-avoid">
            <h2 className={heading}>{r.sections.projects}</h2>
            <ul className="mt-2 space-y-1.5">
              {projects.map((p) => (
                <li key={p.slug} className="grid grid-cols-[140px_1fr] gap-3 text-sm leading-snug">
                  <span className="font-semibold text-fg">
                    {p.name} <span className="font-mono text-xs font-normal text-muted">{p.year}</span>
                  </span>
                  <span className="text-muted">
                    <span className="text-fg/90">{p.tagline}</span>{" "}
                    <span className="font-mono text-xs">{p.status} · {cleanUrl(p.url)}</span>
                    <span className="mt-0.5 block font-mono text-xs">{p.stack.join(" · ")}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-4 break-inside-avoid">
            <h2 className={heading}>{r.sections.education}</h2>
            <p className="mt-2 grid grid-cols-[140px_1fr] gap-3 text-sm leading-snug">
              <span className="font-semibold text-fg">{education.school}</span>
              <span className="text-muted">
                {education.course} · {education.place}
              </span>
            </p>
          </section>

          <section className="mt-4 break-inside-avoid">
            <h2 className={heading}>{r.sections.skills}</h2>
            <ul className="mt-2 space-y-1">
              {uses
                .filter((g) => g.items.length)
                .map((g) => (
                  <li key={g.group} className="grid grid-cols-[140px_1fr] gap-3 text-sm leading-snug">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted">{g.group}</span>
                    <span className="text-fg">{g.items.map((it) => it.name).join(" · ")}</span>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
