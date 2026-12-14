import type { Project } from "./content";

// Filipino translations of the portfolio content in lib/content.ts. Names, links, stacks and
// other values that don't change between languages stay in content.ts only.
type ProjectText = Partial<Pick<Project, "tagline" | "summary" | "problem" | "features" | "role" | "status" | "category" | "team">>;

export const fil = {
  profile: {
    status: "Bukas sa internship at freelance",
    headline: "Gumagawa ako ng AI-powered na web at mobile na produkto para sa totoong komunidad.",
    bio: "Estudyante ng BS Information Technology sa Samar State University. Nagdidisenyo, gumagawa at naglalabas ako ng full-stack apps — mula sa mga platform para sa silid-aralan hanggang sa mga dashboard para sa disaster response — at gumagamit ako ng AI tools para mabilis na maging produkto ang isang ideya.",
  },
  focus: [
    {
      title: "Software Development",
      body: "Ginagawang maaasahang software ang mga problemang pang-eskwela at pangkomunidad — mula sa classroom platform at civic tools hanggang sa offline-first na disaster response system.",
    },
    {
      title: "Full-Stack Web & Mobile",
      body: "Mga app sa Next.js, Node.js at React Native gamit ang Supabase, Postgres o Firebase — offline-first kung kailangan.",
    },
    {
      title: "UI/UX Design",
      body: "Mula Figma hanggang production. Mga interface na kalmado, mabilis at madaling gamitin para sa mga guro, rescuer, residente at artist.",
    },
  ],
  projects: {
    syneed: {
      tagline: "Mga silid-aralang laging konektado.",
      summary: "Isang classroom platform na pinagsasama ang gawain sa klase, komunikasyon at consent-based na safety tools sa iisang Android app.",
      problem:
        "Gumagamit ang mga guro ng iba't ibang group chat, papel na iskedyul at hiwa-hiwalay na app para maabot ang mga estudyante, at nag-aalala ang mga pamilya sa kaligtasan ng mga bata papunta sa klase. Pinagsasama ng SyneED ang classroom hub, messaging at opt-in na safety tools sa iisang lugar, na may role-based access para sa mga guro, estudyante at administrador.",
      features: [
        "Classroom hub na may iskedyul, gawain at submission",
        "Realtime na class chat at progress view",
        "Opt-in at consent-based na pagbabahagi ng lokasyon",
        "Pag-apruba ng admin sa mga bagong account ng guro",
        "In-app na support request at 30-araw na pagbura ng account na puwedeng kanselahin",
        "Interactive na 3D virtual classroom sa landing page",
      ],
      role: "Project Lead at Full-Stack Developer",
      status: "Proyektong pang-akademiko · Android",
    },
    tanom: {
      tagline: "Magtanim nang tama, kahit nagbabago ang klima.",
      summary:
        "Unang Pwesto sa SSU Student AgriTech Innovation Pitch Fest 2026: isang climate- at hazard-aware na GIS Android app na may AR para sa crop suitability mapping sa Catbalogan City.",
      problem:
        "Halos kalahati ng mga magsasakang Pilipino ay 50 taong gulang pataas, habang ginagawang mas mahirap ng El Niño, La Niña, bagyo, baha at landslide ang bawat pagtatanim. Pinagsasama ng TANOM ang Python geospatial pipeline sa 2,817 na 250 m na bloke, isang offline-first na Android app na may ARCore crop preview, at web dashboard para sa lokal na tanggapan ng agrikultura upang malaman ng mga magsasaka sa Catbalogan kung ano ang itatanim, saan at kailan.",
      features: [
        "Offline-first na crop suitability scoring sa 2,817 na 250 m na bloke sa Catbalogan",
        "AR crop preview (ARCore) na nagpapakita ng taas ng pananim, paglaki at spacing grid",
        "6 na suportadong pananim: Niyog, Abaka, Kakaw, Palay, Kamoteng-kahoy at Kamote",
        "Oras-oras na gabay sa pag-spray, paalala sa farm plan at gabay sa mga peste",
        "Bilingual na interface sa English at Waray na may read-aloud support",
        "Web dashboard para sa tanggapan ng agrikultura sa pag-beripika ng mga ulat at babala sa klima",
      ],
      status: "Unang Pwesto · AgriTech Pitch Fest",
    },
    "ka-andam": {
      tagline: "Pagtugon sa sakuna at maagang babala para sa Catbalogan City.",
      summary:
        "Ang aking BSIT capstone project: isang offline-first na disaster response mobile app para sa mga mamamayan at rescuer (CDRRMO at CSWDO) na may kasamang Next.js command center para sa Catbalogan City.",
      problem:
        "Tuwing may bagyo at baha, kailangan ng mga mamamayan ng malinaw na babala at ligtas na ruta kahit walang signal, habang kailangan ng CDRRMO at CSWDO ng iisang live na view ng mga ulat, evacuation center at naka-deploy na team. Pinagsasama ng KA-ANDAM ang React Native mobile app na may offline na mapa ng Catbalogan at LoRa mesh chat, kasama ang Next.js web command center sa Supabase at PostGIS.",
      features: [
        "Interactive na Mapbox map na may real-time GPS, hazard layer, evacuation center at offline na ruta",
        "Maagang babala, PAGASA signal at 24-oras na forecast alert para sa ulan, hangin at dagat",
        "Pag-ulat ng panganib na may larawan, paghingi ng tulong, go-bag checklist at emergency hotline",
        "In-app messaging sa mga responder, ChassBot AI assistant at offline na LoRa mesh chat",
        "Mode para sa CDRRMO at CSWDO rescuer na may live operations, mission routing at field assessment",
        "Next.js web command center para sa koordinasyon ng mga team, babala at ulat ng insidente",
      ],
      status: "Capstone · Ginagawa pa",
    },
    "samar-agos": {
      tagline: "Matalinong pagmo-monitor at pagtugon sa serbisyo ng tubig.",
      summary:
        "Alam ng mga residente ang aasahan. Alam ng water provider kung saan kikilos. Isang platform na nag-uugnay ng mga ulat ng komunidad tungkol sa tubig sa monitoring, forecasting at field response.",
      problem:
        "Ang mga water interruption sa Catbalogan ay iniuulat sa magkakahiwalay na tawag at post, kaya huli nang kumikilos ang provider at naghihintay lang ang mga residente. Ginagawang operational na ebidensya ng SAMAR-AGOS ang mga ulat ng komunidad, nagbibigay ng forecast bago lumala ang kakulangan, at tinatapos ang proseso sa mga advisory na kinukumpirma ng mga residente.",
      features: [
        "Mga ulat ng komunidad at pag-track ng insidente",
        "Trend ng konsumo at demand forecasting",
        "View ng reservoir at maagang babala sa kakulangan",
        "Mga work order para sa mga field responder",
        "Mapa ng barangay at service zone na may datos ng panahon",
        "Mga demo na senaryo: tag-araw, sirang pump, tagas sa tubo",
      ],
      team: ["Team Los Codigos · rSCENE 2026 Hackathon"],
      status: "Live · Ginawa sa hackathon",
    },
    siningsumpay: {
      tagline: "Sining mula sa mga lokal na artist, sa iyong dingding.",
      summary:
        "Isang Android marketplace kung saan nakakahanap ang mga collector ng orihinal na sining mula sa mga lokal na artist, nasisilip ito sa kanilang kuwarto, at nakakabayad nang ligtas.",
      problem:
        "Kaunti ang ligtas na paraan ng mga lokal na artist sa Samar para magbenta, at nag-aalangan ang mga mamimili na magbayad bago makita ang likha. Hinahawakan ng SiningSumpay ang bayad hanggang dumating ang artwork, ipinapakita ang tunay na laki nito sa kuwarto ng collector, at binibigyan ang mga artist ng commission at payout sa iisang app. Nagsimula ito bilang prototype ng Team Los Codigos sa rSCENE 2025 Hackathon; ang buong sistema ay ginawa noong 2026.",
      features: [
        "View in Room — camera preview sa tunay na laki, may frame",
        "Personalized na feed, search at filter ng presyo",
        "Mga alok at commission na may deposito",
        "Escrow-style na payout sa GCash, Maya, GrabPay o card",
        "Mapa ng mga malapit na exhibit, gallery at art shop",
        "Verified artist badge, mga kuwento at QR artist card",
      ],
      status: "Android · May APK na",
    },
  } satisfies Record<string, ProjectText>,
  experience: [
    {
      period: "Nob 2026",
      title: "Unang Pwesto · SSU AgriTech Innovation Pitch Fest",
      org: "Team Los Codigos · TANOM",
      body: "Binuo ang buong sistema ng TANOM — offline-first na GIS Android app na may ARCore, Python geospatial pipeline, Supabase backend, dashboard para sa tanggapan ng agrikultura at 3D web showcase — na nanalo ng Unang Pwesto at uusad sa regional competition.",
    },
    {
      period: "2026 — Kasalukuyan",
      title: "Capstone Project · KA-ANDAM",
      org: "Samar State University · BSIT",
      body: "Gumagawa ng offline-first na disaster response mobile app para sa mga mamamayan, CDRRMO at CSWDO — may offline map, LoRa mesh chat at Next.js command center para sa Catbalogan City.",
    },
    {
      period: "2025 — 2026",
      title: "Resource Speaker at Workshop Facilitator · Figma",
      org: "SSU Information Technology Society",
      body: "Naging resource speaker at facilitator sa dalawang magkasunod na taon ng Figma at UI/UX workshop para sa mga estudyante ng IT sa SSU — Shape IT with Figma (Okt 2025) at Design With Figma (Set 2026), na sumasaklaw sa interface fundamentals, interactive prototyping at digital layouts.",
    },
    {
      period: "2025 — 2026",
      title: "Hackathon & Community Developer · Team Los Codigos",
      org: "rSCENE Hackathon · Catbalogan City",
      body: "Ginawa ang SAMAR-AGOS (2026) at ang prototype ng SiningSumpay (2025) sa rSCENE, at dinala ang SiningSumpay mula Figma hanggang buong Android release.",
    },
    {
      period: "2024 — Kasalukuyan",
      title: "Software Development",
      org: "BS Information Technology · Samar State University",
      body: "Nag-aaral ng mga kurso sa IT habang nagdidisenyo at gumagawa ng mga full-stack software solution at system para sa mga proyektong pang-eskwela at pangkomunidad.",
    },
  ],
  hackathons: [
    { date: "Nobyembre 10, 2026", result: "Unang Pwesto" },
    { date: "Oktubre 6, 2026", result: "Kalahok" },
    { date: "Hunyo 16, 2025", result: "Kalahok", stage: "prototype" },
  ],
  stats: ["Mga produktong nagawa", "Tools sa stack", "Mga kompetisyon", "Disiplina: Web · Mobile · UX"],
  nav: { about: "Tungkol", projects: "Proyekto", experience: "Karanasan", stack: "Stack", contact: "Kontak" } as Record<string, string>,
  now: {
    updated: "Nobyembre 2026",
    items: [
      "Ginagawa ang KA-ANDAM, ang aking BSIT capstone project para sa disaster response ng Catbalogan City.",
      "Inihahanda ang TANOM para sa regional AgriTech competition matapos manalo ng Unang Pwesto sa SSU AgriTech Pitch Fest 2026.",
      "Pinapalalim ang kasanayan sa full-stack web, mobile at geospatial development sa mga proyektong pangkomunidad.",
      "Bukas sa internship at freelance na oportunidad.",
    ],
  },
  // Keyed by the English group name / item name in content.ts.
  uses: {
    groups: {
      "AI tools": "AI tools",
      "Languages & frameworks": "Mga language at framework",
      "Data & backend": "Data at backend",
      "Design & deploy": "Disenyo at deploy",
    } as Record<string, string>,
    notes: {
      "Claude Code": "Agentic coding sa terminal, mula pagpaplano hanggang paglabas.",
      Codex: "Pangalawang AI pair programmer para sa paggawa at pag-review ng code.",
      Cursor: "AI code editor para sa araw-araw na paggawa at refactor.",
      Windsurf: "AI code editor na may agentic na pag-edit ng maraming file.",
      Antigravity: "Agent-first na IDE para sa pagpaplano at pagpapatakbo ng malalaking pagbabago.",
      Replit: "Mabilisang prototype at hosted demo sa browser.",
      "Google Gemini": "Nagpapatakbo sa AI assistant ng site na ito.",
      "Next.js": "Mga web app at landing page, kasama ang portfolio na ito.",
      "React Native": "Mga Android app tulad ng KA-ANDAM, TANOM, SyneED at SiningSumpay.",
      Expo: "Build, navigation at over-the-air updates para sa React Native.",
      "TypeScript & JavaScript": "Ang language sa likod ng karamihan ng aking proyekto.",
      "Node.js": "Mga API at server-side na trabaho.",
      "Python & C": "Geospatial data pipeline, scripting at mga gawain sa kurso.",
      "Tailwind CSS & shadcn/ui": "Styling at accessible na UI building blocks.",
      "Three.js": "3D sa web, tulad ng hero ng site na ito.",
      Supabase: "Postgres, auth at storage para sa karamihan ng aking app.",
      "Firebase & Firestore": "Auth at realtime na datos para sa SAMAR-AGOS.",
      "PostgreSQL, PostGIS & MySQL": "Mga relational at geospatial database, kasama ang PostGIS para sa KA-ANDAM.",
      Mapbox: "Interactive at offline-ready na mapa para sa KA-ANDAM at TANOM.",
      SQLite: "Lokal na offline storage para sa 2,817-block suitability grid ng TANOM.",
      WatermelonDB: "Offline-first na lokal na database para sa React Native.",
      Figma: "Wireframe, UI design at prototype.",
      Canva: "Pitch deck, poster at graphics para sa social media.",
      Vercel: "Hosting ng mga Next.js app, kasama ang site na ito.",
      Netlify: "Mga static site at mabilisang deploy.",
    } as Record<string, string>,
  },
};
