import { dict } from "@/lib/dict";
import { localePath, type Lang } from "@/lib/i18n";
import { getContent } from "@/lib/localized";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectRail } from "./ProjectRail";

export function Projects({ lang }: { lang: Lang }) {
  const { projects } = getContent(lang);
  const t = dict[lang];
  const items = projects.map((p) => ({
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    category: p.category,
    year: p.year,
    status: p.status,
    image: p.image,
    url: p.url,
    href: localePath(lang, `/projects/${p.slug}`),
  }));

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-24 sm:px-6 md:py-32">
      <SectionHeader
        index="02"
        label={t.sections.projects.label}
        title={t.sections.projects.title}
        description={t.sections.projects.description}
      />

      <Reveal>
        <ProjectRail items={items} labels={{ view: t.projects.view, read: t.projects.read, liveSite: t.projects.liveSite }} />
      </Reveal>
    </section>
  );
}
