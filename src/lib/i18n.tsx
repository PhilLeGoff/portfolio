import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "fr";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
};

const I18nContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "plg-lang";

const dict: Record<Lang, Record<string, string>> = {
  en: {
    // Header / footer
    "nav.index": "Index",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.getInTouch": "Discuss a role",
    "nav.openMenu": "Open navigation menu",
    "nav.closeMenu": "Close navigation menu",
    "nav.mobileNavigation": "Mobile navigation",
    "a11y.skip": "Skip to main content",

    "footer.colophon": "Current focus",
    "footer.available": "Looking for my next",
    "footer.availableEmphasis": "Full Stack web and/or mobile role",
    "footer.startConversation": "Discuss an opportunity",
    "footer.sitemap": "Sitemap",
    "footer.elsewhere": "Elsewhere",
    "footer.studio": "Location",
    "footer.location": "Near Lyon, France",
    "footer.tz": "CET / UTC+1",
    "footer.rights": "Designed and built with care.",

    // Home
    "home.edition": "Open to job opportunities · 2026",
    "home.title.a": "Full-stack",
    "home.title.b": "developer",
    "home.title.c": "Looking for my",
    "home.title.d": "next team",
    "home.lede":
      "I'm a JavaScript and TypeScript developer based near Lyon. I'm looking for a Full Stack web and/or mobile role where I can build useful applications and contribute to both the front-end and back-end.",
    "home.cta.view": "Explore my work",
    "home.cta.contact": "Discuss a role",
    "home.meta.name": "Name",
    "home.meta.role": "Role",
    "home.meta.based": "Based",
    "home.meta.roleVal": "Full Stack Developer",
    "home.meta.basedVal": "Near Lyon, France",
    "home.portrait": "Portrait",
    "home.work.eyebrow": "Selected work",
    "home.work.title.a": "Projects, in their",
    "home.work.title.b": "long form",
    "home.work.all": "All projects",
    "home.work.read": "Read the case study",
    "home.approach.eyebrow": "Approach",
    "home.approach.title.a": "Engineering meets",
    "home.approach.title.b": "design taste",
    "home.approach.1.t": "Product thinking first",
    "home.approach.1.d":
      "Every line of code is in service of a clear outcome — for the user, the team, and the business.",
    "home.approach.2.t": "Calm interfaces",
    "home.approach.2.d":
      "Restraint, hierarchy, and rhythm. I treat the interface as an object that should age well.",
    "home.approach.3.t": "Modern stack, durable choices",
    "home.approach.3.d":
      "TypeScript, React, React Native, Node — composed pragmatically around the problem at hand.",
    "home.approach.4.t": "AI as a quiet capability",
    "home.approach.4.d":
      "Intelligent features that disappear into the flow, instead of demanding attention.",
    "home.cta.eyebrow": "My next role",
    "home.cta.title.a": "Building a thoughtful product?",
    "home.cta.title.b": "I'd like to help.",
    "home.cta.start": "Discuss an opportunity",

    // Projects index
    "projects.eyebrow": "Index — Projects",
    "projects.title.a": "A small body of work,",
    "projects.title.b": "carefully chosen",
    "projects.lede":
      "Each project is documented as a case study — what it set out to do, the decisions behind it, and the result. I prefer fewer projects, told well.",
    "projects.open": "Open",
    "projects.engagement": "What I'm looking for",
    "projects.engagement.title.a": "A Full Stack role building",
    "projects.engagement.title.b": "web and/or mobile apps",
    "projects.p1.title": "Reflexx",
    "projects.p1.summary":
      "Merchant dashboard and mobile app for loyalty, rewards, campaigns, statistics, and engagement.",
    "projects.p1.role": "Lead engineer & designer",
    "projects.p2.year": "2024 → Present",
    "projects.p2.role": "Full Stack Web & Mobile Developer",
    "projects.p2.summary":
      "Development of TEAMUPP's iOS and Android app, internal back office, engagement workflows, analytics, and reporting, with integrations for Apple Health, Google Fit, Garmin, Fitbit, and Strava.",
    "projects.p2.overview": "Overview only",

    // Reflexx case
    "rf.allProjects": "All projects",
    "rf.eyebrow": "Case study · 01",
    "rf.title.a": "Reflexx",
    "rf.title.b": " — a quieter way to run loyalty.",
    "rf.lede":
      "A merchant dashboard and mobile companion designed around the rituals of a busy shop owner — campaigns, rewards, statistics, and customer engagement, made calm and legible.",
    "rf.meta.year": "Year",
    "rf.meta.role": "Role",
    "rf.meta.roleVal": "Lead engineer & designer",
    "rf.meta.surfaces": "Surfaces",
    "rf.meta.stack": "Stack",
    "rf.fig1": "Fig. 01 — Merchant dashboard overview",
    "rf.overview": "§ Overview",
    "rf.overview.lede":
      "Reflexx replaces a fragmented stack of loyalty tools with a single, opinionated product. The dashboard belongs to the merchant. The mobile app belongs to their customer. Both share one language.",
    "rf.role.title": "Role",
    "rf.role.d":
      "I led product engineering and design — from architecture decisions to the smallest empty state. Worked end to end with the founding team.",
    "rf.tech.title": "Technologies",
    "rf.companion.eyebrow": "§ The companion",
    "rf.companion.title.a": "A pocketable,",
    "rf.companion.title.b": "deferential",
    "rf.companion.title.c": "app for customers.",
    "rf.companion.d":
      "The mobile companion stays out of the way. Customers see their points, their next reward, and a quiet feed of curated offers from merchants they already trust.",
    "rf.fig2": "Fig. 02 — Mobile companion",
    "rf.challenge": "§ Challenge",
    "rf.challenge.t": "Loyalty tools feel busy.",
    "rf.challenge.d":
      "Most merchant platforms accumulate features instead of curating them. Owners drown in dashboards built for analysts, not operators.",
    "rf.solution": "§ Solution",
    "rf.solution.t": "A single, calm canvas.",
    "rf.solution.d":
      "We designed an opinionated dashboard around three daily decisions — who to thank, who to bring back, what to test next. Everything else recedes.",
    "rf.outcome": "§ Outcome",
    "rf.outcome.t": "Adoption that sticks.",
    "rf.outcome.d":
      "Pilot merchants run weekly campaigns without a launch checklist. Engagement is measured by what's repeated, not what's clicked once.",
    "rf.next": "Next",
    "rf.next.title.a": "All projects,",
    "rf.next.title.b": "in their long form",

    // About
    "about.eyebrow": "About",
    "about.title.a": "An engineer who",
    "about.title.b": "thinks like a designer",
    "about.p1":
      "I'm Philippe Le Goff, a Full Stack JavaScript / TypeScript developer based near Lyon. My career began with a mobile development internship in 2018. Since then, I have built web and mobile applications, including AI-enabled features, with particular attention to code quality, architecture, and interface design.",
    "about.p2":
      "I value projects that allow me to contribute to both the technical foundations of an application and the experience it provides. Understanding a need, building a reliable solution, and making it clear and pleasant to use are the aspects of development that motivate me most.",
    "about.p3":
      "I am currently looking for a Full Stack web and/or mobile developer position. I would like to join a team where I can contribute across the front-end and back-end, deepen my skills alongside other developers, and help deliver useful applications. I bring autonomy, curiosity, and a strong commitment to writing maintainable code.",
    "about.currentFocus": "Current job search",
    "about.stack.languages": "Languages",
    "about.stack.frameworks": "Frontend & mobile",
    "about.stack.backend": "Backend & data",
    "about.stack.testing": "Testing",
    "about.stack.delivery": "Tools & delivery",
    "about.stack.practice": "Engineering",
    "about.stack.practice.items": "REST API design, Application security (OWASP), AI integration",
    "about.based": "Based",
    "about.basedVal": "Near Lyon, France",
    "about.languages": "Languages",
    "about.languagesVal": "English, French",
    "about.timeline": "Timeline",
    "about.timeline.title.a": "From a first app",
    "about.timeline.title.b": "to Full Stack development",
    "about.tl.1.year": "2025 → Present",
    "about.tl.1.t": "Product Owner & Full Stack Developer · Reflexx",
    "about.tl.1.d":
      "Leading the product and building the merchant dashboard and mobile app across loyalty, rewards, campaigns, analytics and customer engagement, while owning the front-end and back-end architecture and overall UX consistency.",
    "about.tl.2.year": "2024 → Present",
    "about.tl.2.t": "Full Stack Web & Mobile Developer · TEAMUPP",
    "about.tl.2.d":
      "Building TEAMUPP's iOS and Android app, internal back office, engagement workflows, analytics and reporting tools, with integrations for Apple Health, Google Fit, Garmin, Fitbit and Strava.",
    "about.tl.3.year": "2018",
    "about.tl.3.t": "Mobile Developer Intern · JRC, Ispra",
    "about.tl.3.d":
      "Built a mobile app to manage school bus operations during an internship at the Joint Research Centre in Ispra, Italy. Seeing software solve a concrete need is what made me want to become a developer.",
    "about.cta.a": "I could be a fit for",
    "about.cta.b": "your team",
    "about.cta.btn": "Discuss a role",

    // Contact
    "contact.eyebrow": "Contact",
    "contact.title.a": "Let's discuss where I can",
    "contact.title.b": "contribute",
    "contact.lede":
      "I'm primarily looking for a Full Stack web and/or mobile development position. If my experience fits a role you're hiring for, send me a message and I'll reply within two business days.",
    "contact.brief": "§ Opportunity",
    "contact.briefTitle": "Tell me about the role and the team.",
    "contact.f.name": "Name",
    "contact.f.namePh": "Your name",
    "contact.f.email": "Email",
    "contact.f.emailPh": "you@studio.com",
    "contact.f.company": "Company",
    "contact.f.companyPh": "Company name",
    "contact.f.msg": "Tell me about the role",
    "contact.f.msgPh": "What would I work on, and with whom?",
    "contact.send": "Send message",
    "contact.sending": "Sending message…",
    "contact.error": "The message could not be sent. Please try again or email me directly.",
    "contact.successTitle": "Message received.",
    "contact.successText": "Thank you for getting in touch. I'll reply within two business days.",
    "contact.sendAnother": "Send another message",
    "contact.fallback":
      "The contact form is temporarily unavailable, but you can still reach me directly by email.",
    "contact.fallbackCta": "Email me directly",
    "contact.direct": "§ Or, directly",
    "contact.ch.email": "Email",
    "contact.ch.gh": "GitHub",
    "contact.ch.li": "LinkedIn",
    "contact.ch.studio": "Location",
    "contact.ch.studioVal": "Near Lyon, France · CET",
    "contact.currently": "Currently",
    "contact.currentlyText.a": "Actively looking for a",
    "contact.currentlyText.b": "Full Stack web and/or mobile JavaScript / TypeScript role",
    "contact.currentlyText.c": " within a collaborative team.",
  },
  fr: {
    "nav.index": "Accueil",
    "nav.projects": "Projets",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.getInTouch": "Parler d'un poste",
    "nav.openMenu": "Ouvrir le menu de navigation",
    "nav.closeMenu": "Fermer le menu de navigation",
    "nav.mobileNavigation": "Navigation mobile",
    "a11y.skip": "Aller au contenu principal",

    "footer.colophon": "Objectif actuel",
    "footer.available": "Je recherche mon prochain",
    "footer.availableEmphasis": "poste Full Stack web et/ou mobile",
    "footer.startConversation": "Parler d'une opportunité",
    "footer.sitemap": "Plan du site",
    "footer.elsewhere": "Ailleurs",
    "footer.studio": "Localisation",
    "footer.location": "Près de Lyon, France",
    "footer.tz": "CET / UTC+1",
    "footer.rights": "Conçu et développé avec soin.",

    "home.edition": "Ouvert aux opportunités · 2026",
    "home.title.a": "Développeur",
    "home.title.b": "full-stack",
    "home.title.c": "À la recherche de ma",
    "home.title.d": "prochaine équipe",
    "home.lede":
      "Je suis développeur JavaScript et TypeScript, basé près de Lyon. Je recherche un poste Full Stack web et/ou mobile où créer des applications utiles et contribuer au front-end comme au back-end.",
    "home.cta.view": "Découvrir mon travail",
    "home.cta.contact": "Parler d'un poste",
    "home.meta.name": "Nom",
    "home.meta.role": "Rôle",
    "home.meta.based": "Basé",
    "home.meta.roleVal": "Développeur Full Stack",
    "home.meta.basedVal": "Près de Lyon, France",
    "home.portrait": "Portrait",
    "home.work.eyebrow": "Travaux sélectionnés",
    "home.work.title.a": "Des projets, dans leur",
    "home.work.title.b": "forme longue",
    "home.work.all": "Tous les projets",
    "home.work.read": "Lire l'étude de cas",
    "home.approach.eyebrow": "Approche",
    "home.approach.title.a": "L'ingénierie rencontre le",
    "home.approach.title.b": "goût du design",
    "home.approach.1.t": "La pensée produit d'abord",
    "home.approach.1.d":
      "Chaque ligne de code sert un résultat clair — pour l'utilisateur, l'équipe et l'entreprise.",
    "home.approach.2.t": "Interfaces apaisées",
    "home.approach.2.d":
      "Retenue, hiérarchie et rythme. Je traite l'interface comme un objet qui doit bien vieillir.",
    "home.approach.3.t": "Stack moderne, choix durables",
    "home.approach.3.d":
      "TypeScript, React, React Native, Node — assemblés pragmatiquement autour du problème à résoudre.",
    "home.approach.4.t": "L'IA comme capacité discrète",
    "home.approach.4.d":
      "Des fonctionnalités intelligentes qui se fondent dans le flux, sans réclamer l'attention.",
    "home.cta.eyebrow": "Mon prochain poste",
    "home.cta.title.a": "Vous construisez un produit exigeant ?",
    "home.cta.title.b": "J'aimerais y contribuer.",
    "home.cta.start": "Parler d'une opportunité",

    "projects.eyebrow": "Index — Projets",
    "projects.title.a": "Un corpus restreint,",
    "projects.title.b": "soigneusement choisi",
    "projects.lede":
      "Chaque projet est documenté comme une étude de cas — son intention, les décisions prises et le résultat. Je préfère peu de projets, bien racontés.",
    "projects.open": "Ouvrir",
    "projects.engagement": "Ce que je recherche",
    "projects.engagement.title.a": "Un poste Full Stack pour créer",
    "projects.engagement.title.b": "des apps web et/ou mobiles",
    "projects.p1.title": "Reflexx",
    "projects.p1.summary":
      "Dashboard marchand et application mobile pour la fidélité, les récompenses, les campagnes, les statistiques et l'engagement.",
    "projects.p1.role": "Lead ingénieur & designer",
    "projects.p2.year": "2024 → Aujourd'hui",
    "projects.p2.role": "Développeur Web & Mobile Full Stack",
    "projects.p2.summary":
      "Développement de l'application iOS et Android TEAMUPP, du back-office interne, des parcours d'engagement, des outils d'analyse et de reporting, avec des intégrations Apple Health, Google Fit, Garmin, Fitbit et Strava.",
    "projects.p2.overview": "Aperçu uniquement",

    "rf.allProjects": "Tous les projets",
    "rf.eyebrow": "Étude de cas · 01",
    "rf.title.a": "Reflexx",
    "rf.title.b": " — une manière plus sereine de gérer la fidélité.",
    "rf.lede":
      "Un dashboard marchand et son compagnon mobile, pensés autour des rituels quotidiens d'un commerçant — campagnes, récompenses, statistiques et engagement, rendus calmes et lisibles.",
    "rf.meta.year": "Année",
    "rf.meta.role": "Rôle",
    "rf.meta.roleVal": "Lead ingénieur & designer",
    "rf.meta.surfaces": "Surfaces",
    "rf.meta.stack": "Stack",
    "rf.fig1": "Fig. 01 — Vue d'ensemble du dashboard marchand",
    "rf.overview": "§ Vue d'ensemble",
    "rf.overview.lede":
      "Reflexx remplace un empilement fragmenté d'outils de fidélité par un produit unique et affirmé. Le dashboard appartient au marchand. L'application mobile appartient à ses clients. Les deux parlent une même langue.",
    "rf.role.title": "Rôle",
    "rf.role.d":
      "J'ai mené l'ingénierie produit et le design — des décisions d'architecture jusqu'au plus petit empty state. Travail de bout en bout avec l'équipe fondatrice.",
    "rf.tech.title": "Technologies",
    "rf.companion.eyebrow": "§ Le compagnon",
    "rf.companion.title.a": "Une application mobile",
    "rf.companion.title.b": "discrète",
    "rf.companion.title.c": ", pensée pour les clients.",
    "rf.companion.d":
      "Le compagnon mobile reste en retrait. Les clients voient leurs points, leur prochaine récompense, et un flux apaisé d'offres choisies par les marchands qu'ils connaissent déjà.",
    "rf.fig2": "Fig. 02 — Compagnon mobile",
    "rf.challenge": "§ Défi",
    "rf.challenge.t": "Les outils de fidélité sont saturés.",
    "rf.challenge.d":
      "La plupart des plateformes marchandes accumulent les fonctionnalités au lieu de les sélectionner. Les commerçants se noient dans des dashboards pensés pour des analystes, pas des opérateurs.",
    "rf.solution": "§ Solution",
    "rf.solution.t": "Une seule toile, apaisée.",
    "rf.solution.d":
      "Un dashboard affirmé conçu autour de trois décisions quotidiennes — qui remercier, qui faire revenir, quoi tester. Tout le reste s'efface.",
    "rf.outcome": "§ Résultat",
    "rf.outcome.t": "Une adoption qui dure.",
    "rf.outcome.d":
      "Les marchands pilotes mènent des campagnes hebdomadaires sans checklist de lancement. L'engagement se mesure à ce qui se répète, pas à ce qui se clique une seule fois.",
    "rf.next": "Suite",
    "rf.next.title.a": "Tous les projets,",
    "rf.next.title.b": "dans leur forme longue",

    "about.eyebrow": "À propos",
    "about.title.a": "Un ingénieur qui",
    "about.title.b": "pense comme un designer",
    "about.p1":
      "Je suis Philippe Le Goff, développeur Full Stack JavaScript / TypeScript basé près de Lyon. Mon parcours a débuté en 2018 par un stage en développement mobile. Depuis, je développe des applications web et mobiles, dont certaines intègrent des fonctionnalités liées à l'IA, en accordant une attention particulière à la qualité du code, à l'architecture et aux interfaces.",
    "about.p2":
      "J'apprécie les projets qui me permettent de contribuer aussi bien aux fondations techniques d'une application qu'à l'expérience qu'elle propose. Comprendre un besoin, construire une solution fiable et rendre son utilisation claire et agréable sont les aspects du développement qui me motivent le plus.",
    "about.p3":
      "Je recherche actuellement un poste de développeur Full Stack web et/ou mobile. Je souhaite rejoindre une équipe au sein de laquelle je pourrai contribuer au front-end comme au back-end, approfondir mes compétences aux côtés d'autres développeurs et participer à la réalisation d'applications utiles. Je travaille avec autonomie, curiosité et une attention constante à la qualité et à la maintenabilité du code.",
    "about.currentFocus": "Recherche actuelle",
    "about.stack.languages": "Langages",
    "about.stack.frameworks": "Frontend & mobile",
    "about.stack.backend": "Backend & données",
    "about.stack.testing": "Tests",
    "about.stack.delivery": "Outils & livraison",
    "about.stack.practice": "Ingénierie",
    "about.stack.practice.items":
      "Conception d’API REST, Sécurité applicative (OWASP), Intégration IA",
    "about.based": "Basé",
    "about.basedVal": "Près de Lyon, France",
    "about.languages": "Langues",
    "about.languagesVal": "Anglais, Français",
    "about.timeline": "Chronologie",
    "about.timeline.title.a": "D’une première app",
    "about.timeline.title.b": "au développement Full Stack",
    "about.tl.1.year": "2025 → Aujourd’hui",
    "about.tl.1.t": "Product Owner & développeur Full Stack · Reflexx",
    "about.tl.1.d":
      "Pilotage du produit et développement du dashboard commerçant et de l’application mobile autour de la fidélisation, des récompenses, des campagnes, des statistiques et de l’engagement client, avec la responsabilité de l’architecture front-end, back-end et de la cohérence UX globale.",
    "about.tl.2.year": "2024 → Aujourd’hui",
    "about.tl.2.t": "Développeur Web & Mobile Full Stack · TEAMUPP",
    "about.tl.2.d":
      "Développement de l’application iOS et Android TEAMUPP, du back-office interne, des parcours d’engagement, des outils d’analyse et de reporting, avec des intégrations Apple Health, Google Fit, Garmin, Fitbit et Strava.",
    "about.tl.3.year": "2018",
    "about.tl.3.t": "Stagiaire développeur mobile · JRC, Ispra",
    "about.tl.3.d":
      "Création d’une application mobile pour gérer le transport scolaire pendant un stage au Centre commun de recherche à Ispra, en Italie. Voir un logiciel répondre à un besoin concret m’a donné l’envie de devenir développeur.",
    "about.cta.a": "Je peux contribuer à",
    "about.cta.b": "votre équipe",
    "about.cta.btn": "Parler d'un poste",

    "contact.eyebrow": "Contact",
    "contact.title.a": "Parlons de ce que je peux",
    "contact.title.b": "apporter",
    "contact.lede":
      "Je recherche avant tout un poste de développeur Full Stack web et/ou mobile. Si mon expérience correspond à un poste ouvert, envoyez-moi un message et je vous répondrai sous deux jours ouvrés.",
    "contact.brief": "§ Opportunité",
    "contact.briefTitle": "Parlez-moi du poste et de l'équipe.",
    "contact.f.name": "Nom",
    "contact.f.namePh": "Votre nom",
    "contact.f.email": "Email",
    "contact.f.emailPh": "vous@studio.com",
    "contact.f.company": "Entreprise",
    "contact.f.companyPh": "Nom de l'entreprise",
    "contact.f.msg": "Parlez-moi du poste",
    "contact.f.msgPh": "Sur quoi travaillerais-je, et avec qui ?",
    "contact.send": "Envoyer le message",
    "contact.sending": "Envoi du message…",
    "contact.error":
      "Le message n'a pas pu être envoyé. Veuillez réessayer ou me contacter directement par email.",
    "contact.successTitle": "Message reçu.",
    "contact.successText": "Merci pour votre message. Je vous répondrai sous deux jours ouvrés.",
    "contact.sendAnother": "Envoyer un autre message",
    "contact.fallback":
      "Le formulaire de contact est temporairement indisponible, mais vous pouvez toujours me contacter directement par email.",
    "contact.fallbackCta": "M'écrire par email",
    "contact.direct": "§ Ou, directement",
    "contact.ch.email": "Email",
    "contact.ch.gh": "GitHub",
    "contact.ch.li": "LinkedIn",
    "contact.ch.studio": "Localisation",
    "contact.ch.studioVal": "Près de Lyon, France · CET",
    "contact.currently": "Actuellement",
    "contact.currentlyText.a": "En recherche active d'un",
    "contact.currentlyText.b": "poste Full Stack web et/ou mobile JavaScript / TypeScript",
    "contact.currentlyText.c": " au sein d'une équipe qui aime travailler ensemble.",
  },
};

export function I18nProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.cookie = `${STORAGE_KEY}=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }, [lang]);

  const value: Ctx = {
    lang,
    setLang: setLangState,
    toggle: () => setLangState((l) => (l === "en" ? "fr" : "en")),
    t: (key) => dict[lang][key] ?? dict.en[key] ?? key,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
