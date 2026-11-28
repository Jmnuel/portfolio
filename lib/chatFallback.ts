import { siteUrl } from "./content";
import { localePath, type Lang } from "./i18n";
import { getContent } from "./localized";

const FIL_CUE =
  /\b(ano(?:-ano)?|sino|saan|paano|kailan|ikuwento|kuwento|proyekto|karanasan|kompetisyon|bukas|tungkol|nagawa|ginawa|kanya|niya|siya|mga|magtanong)\b/i;

function detectLang(question: string): Lang {
  return FIL_CUE.test(question) ? "fil" : "en";
}

function findProject(question: string, lang: Lang) {
  const q = question.toLowerCase();
  const { projects } = getContent(lang);
  return projects.find((p) => {
    const slug = p.slug.toLowerCase();
    const compact = slug.replace(/-/g, "");
    const spaced = slug.replace(/-/g, " ");
    return q.includes(slug) || q.includes(p.name.toLowerCase()) || q.includes(compact) || q.includes(spaced);
  });
}

/** Deterministic, public-safe reply derived from portfolio content when live AI providers are unavailable. */
export function fallbackReply(question: string): string {
  const q = question.toLowerCase();
  const lang = detectLang(question);
  const { profile, education, projects, experience, hackathons, now, uses } = getContent(lang);
  const resumeUrl = `${siteUrl}${localePath(lang, "/resume")}`;

  if (/\b(age|birthday|birthdate|old|address|salary|rate|price|grade|gpa|girlfriend|single|parents|family|edad|kaarawan|tirahan|sahod|sweldo)\b/i.test(q)) {
    return lang === "fil"
      ? `Wala akong ganoong personal o pribadong impormasyon — pampublikong impormasyon lang mula sa portfolio na ito ang nakikita ko. Maaari kang mag-email kay ${profile.shortName} sa ${profile.email}.`
      : `I don't have that information — I only share public details from this site. You can email ${profile.shortName} directly at ${profile.email}.`;
  }

  if (/\b(future|next|plan|plans|upcoming|soon|roadmap|currently|working on|hinaharap|susunod|plano|pinagkakaabalahan)\b/i.test(q)) {
    const items = now.items.map((item) => `- ${item}`).join("\n");
    return lang === "fil"
      ? `Wala pang nakalistang bagong plano maliban sa mga kasalukuyang ginagawa ni ${profile.shortName} (${now.updated}):\n${items}\nKung may ideya ka o proyekto, mag-email sa ${profile.email}.`
      : `I don't have information on unannounced future plans, though here is what ${profile.shortName} is currently focused on (${now.updated}):\n${items}\nIf you have a project idea in mind, you can reach him at ${profile.email}.`;
  }

  const project = findProject(question, lang);
  if (project) {
    const studyUrl = `${siteUrl}${localePath(lang, `/projects/${project.slug}`)}`;
    if (lang === "fil") {
      return `**${project.name}** (${project.category}, ${project.year}) — ${project.summary} Ginawa ito ni ${profile.shortName} bilang ${project.role} gamit ang ${project.stack.join(", ")}. Tingnan ang [case study](${studyUrl}) o ang [live site](${project.url}).`;
    }
    return `**${project.name}** (${project.category}, ${project.year}) — ${project.summary} Built by ${profile.shortName} as ${project.role} using ${project.stack.join(", ")}. Read the [case study](${studyUrl}) or visit the [live site](${project.url}).`;
  }

  if (/\b(resume|cv|pdf|curriculum)\b/i.test(q)) {
    return lang === "fil"
      ? `Makikita at mada-download ang resume ni ${profile.shortName} sa [Resume](${resumeUrl}), o direktang mag-email sa ${profile.email}.`
      : `You can view and save ${profile.shortName}'s resume as a PDF on his [Resume page](${resumeUrl}), or reach him directly at ${profile.email}.`;
  }

  if (/\b(competition|hackathon|pitch|rscene|award|win|won|1st|place|nanalo|kompetisyon)\b/i.test(q)) {
    const items = hackathons
      .map((h) => `- **${h.name}** (${h.date}) — ${h.result}${h.project ? ` · ${h.project}${h.stage ? ` (${h.stage})` : ""}` : ""}`)
      .join("\n");
    return lang === "fil"
      ? `Sumali si ${profile.shortName} sa mga kompetisyong ito kasama ang Team Los Codigos:\n${items}`
      : `Here are the competitions ${profile.shortName} has joined with Team Los Codigos:\n${items}`;
  }

  if (/\b(figma|speaker|workshop|facilitator|experience|timeline|work history|karanasan)\b/i.test(q)) {
    const items = experience
      .slice(0, 4)
      .map((e) => `- **${e.title}** (${e.period}, ${e.org}) — ${e.body}`)
      .join("\n");
    return lang === "fil"
      ? `Narito ang mga pangunahing karanasan ni ${profile.shortName}:\n${items}`
      : `Here are ${profile.shortName}'s recent experience highlights:\n${items}`;
  }

  if (/\b(stack|skill|tech|tool|language|framework|database|gamit)\b/i.test(q)) {
    const groups = uses.map((g) => `- **${g.group}**: ${g.items.map((i) => i.name).join(", ")}`).join("\n");
    return lang === "fil"
      ? `Ito ang mga tool at teknolohiyang ginagamit ni ${profile.shortName}:\n${groups}`
      : `Here is ${profile.shortName}'s core tech stack:\n${groups}`;
  }

  if (/\b(intern|hire|freelance|contact|email|linkedin|github|reach|available|open|kontak|bukas)\b/i.test(q)) {
    return lang === "fil"
      ? `${profile.status} si ${profile.shortName}. Maaari mo siyang kontakin sa ${profile.email}, sa [LinkedIn](${profile.links.linkedin}), o tingnan ang kanyang [Resume](${resumeUrl}).`
      : `${profile.shortName} is currently ${profile.status.toLowerCase()}. Reach him at ${profile.email}, connect on [LinkedIn](${profile.links.linkedin}), or view his [Resume](${resumeUrl}).`;
  }

  if (/\b(projects?|built|portfolio|apps?|proyekto|nagawa)\b/i.test(q)) {
    const list = projects
      .map((p) => `- **${p.name}** (${p.category}) — ${p.tagline} ([case study](${siteUrl}${localePath(lang, `/projects/${p.slug}`)}))`)
      .join("\n");
    return lang === "fil"
      ? `Narito ang mga proyektong ginawa ni ${profile.shortName}:\n${list}`
      : `Here are the products ${profile.shortName} has built:\n${list}`;
  }

  if (/\b(school|ssu|samar|catbalogan|education|student|study|course|degree|edukasyon)\b/i.test(q)) {
    return lang === "fil"
      ? `Si ${profile.name} ay nag-aaral ng ${education.course} sa ${education.school} (${education.place}). ${profile.status} siya para sa mga proyekto at internship.`
      : `${profile.name} is studying ${education.course} at ${education.school} in ${education.place}. He is ${profile.status.toLowerCase()}.`;
  }

  return lang === "fil"
    ? `${profile.bio} Tingnan ang kanyang [mga proyekto](${siteUrl}/fil#projects), [Resume](${resumeUrl}), o magpadala ng mensahe sa ${profile.email}.`
    : `${profile.bio} Explore his [projects](${siteUrl}#projects), view his [Resume](${resumeUrl}), or reach out at ${profile.email}.`;
}
