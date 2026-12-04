export const SITE_URL = "https://oussamajdig.netlify.app";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PERSONAL_BRAND = {
  name: "Oussama Jdig",
  givenName: "Oussama",
  familyName: "Jdig",
  jobTitle: "Full Stack Developer",
  location: "Agadir, Morocco",
  email: "jdigoussama7@gmail.com",
  githubUrl: "https://github.com/oussamajdig7",
  instagramUrl: "https://www.instagram.com/4_5fp?igsh=MTd6d3pqcGs0ZDFmNw==",
  ogImage: `${SITE_URL}/og-image.jpg`,
  technologies: [
    "React",
    "Laravel",
    "PHP",
    "JavaScript",
    "MySQL",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
  ],
};

export const VERIFIED_PROJECTS_META = [
  {
    name: "SyndicFlow – Gestion de Syndic Immobilier",
    description:
      "SaaS platform to digitize and automate condominium (copropriété) management with buildings, residents, payments, charges, and an interactive financial dashboard.",
    technologies: ["Laravel 13", "React 19", "PostgreSQL", "Tailwind CSS", "Zustand", "Recharts"],
  },
  {
    name: "Chambre Artisana - Plateforme Web",
    description:
      "Modern web platform built with Laravel for the Chambre d'Artisanat, giving artisans access to news, services, events, and an interactive portal.",
    url: "https://github.com/oussamajdig7/chambre_artisana",
    technologies: ["Laravel 12", "Tailwind CSS 4.0", "MySQL", "Vite"],
  },
  {
    name: "UniPortal - Système Universitaire",
    description:
      "University administration management platform connecting students and administration for course schedules, class rosters, and event calendars.",
    url: "https://github.com/alpha-045/univercity_system",
    technologies: ["React", "Laravel 12+", "Tailwind CSS", "PostgreSQL", "Filament v3+", "Inertia.js"],
  },
];

export const SEO_ROUTES = {
  "/": {
    slug: "",
    label: "Home",
    title: "Oussama Jdig — Full Stack Developer Portfolio | Morocco",
    description:
      "Official portfolio of Oussama Jdig, a Full Stack Developer in Agadir, Morocco specializing in React, Laravel, PHP, JavaScript, MySQL, and MongoDB.",
    canonical: `${SITE_URL}/`,
    pageType: "ProfilePage",
    noscriptHtml: `
      <main>
        <h1>Oussama Jdig</h1>
        <h2>Full Stack Developer — Agadir, Morocco</h2>
        <p>Official portfolio of Oussama Jdig, a Full Stack Developer based in Agadir, Morocco building web applications with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.</p>
        <nav aria-label="Primary navigation">
          <a href="/">Home</a> |
          <a href="/about">About Oussama Jdig</a> |
          <a href="/skills">Skills</a> |
          <a href="/projects">Projects</a> |
          <a href="/timeline">Experience</a> |
          <a href="/contact">Contact</a> |
          <a href="${PERSONAL_BRAND.githubUrl}" rel="me noreferrer">GitHub</a>
        </nav>
      </main>`,
  },
  "/about": {
    slug: "about",
    label: "About",
    title: "About Oussama Jdig — Full Stack Developer in Agadir, Morocco",
    description:
      "Learn about Oussama Jdig, a Full Stack Developer based in Agadir, Morocco, building responsive web applications with React, Laravel, PHP, and JavaScript.",
    canonical: `${SITE_URL}/about`,
    pageType: "AboutPage",
    noscriptHtml: `
      <main>
        <h1>About Oussama Jdig</h1>
        <p>I am Oussama Jdig, a Full Stack Developer in Agadir, Morocco working with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.</p>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> | <a href="/skills">Skills</a> | <a href="/projects">Projects</a> | <a href="/timeline">Experience</a> | <a href="/contact">Contact</a>
        </nav>
      </main>`,
  },
  "/skills": {
    slug: "skills",
    label: "Skills",
    title: "Skills & Tech Stack | Oussama Jdig — Full Stack Developer",
    description:
      "Technical skills of Oussama Jdig: React, JavaScript, HTML5/CSS3, Laravel, PHP, MySQL, MongoDB, PostgreSQL, Git, and Agile web development.",
    canonical: `${SITE_URL}/skills`,
    pageType: "WebPage",
    noscriptHtml: `
      <main>
        <h1>Skills — Oussama Jdig</h1>
        <p>Full Stack Developer skills in Agadir, Morocco: React, JavaScript, HTML5/CSS3, BootStrap CSS, Laravel, PHP, MySQL, MongoDB, PostgreSQL, Git/GitHub, Figma, and Agile/Scrum.</p>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> | <a href="/about">About</a> | <a href="/projects">Projects</a> | <a href="/timeline">Experience</a> | <a href="/contact">Contact</a>
        </nav>
      </main>`,
  },
  "/projects": {
    slug: "projects",
    label: "Projects",
    title: "Projects | Oussama Jdig — Full Stack Developer Portfolio",
    description:
      "Selected Full Stack web projects by Oussama Jdig using React, Laravel, PHP, MySQL, and PostgreSQL: SyndicFlow, Chambre Artisana, and UniPortal.",
    canonical: `${SITE_URL}/projects`,
    pageType: "CollectionPage",
    noscriptHtml: `
      <main>
        <h1>Projects — Oussama Jdig</h1>
        <ul>
          <li><strong>SyndicFlow – Gestion de Syndic Immobilier</strong> (Laravel 13, React 19, PostgreSQL, Tailwind CSS, Zustand, Recharts)</li>
          <li><strong>Chambre Artisana - Plateforme Web</strong> (Laravel 12, Tailwind CSS 4.0, MySQL, Vite)</li>
          <li><strong>UniPortal - Système Universitaire</strong> (React, Laravel 12+, Tailwind CSS, PostgreSQL, Filament v3+, Inertia.js)</li>
        </ul>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> | <a href="/about">About</a> | <a href="/skills">Skills</a> | <a href="/timeline">Experience</a> | <a href="/contact">Contact</a>
        </nav>
      </main>`,
  },
  "/timeline": {
    slug: "timeline",
    label: "Timeline",
    title: "Experience & Education | Oussama Jdig — Full Stack Developer",
    description:
      "Experience and education timeline of Oussama Jdig, Full Stack Developer in Morocco, including Optiza Work internship and OFPPT digital development training.",
    canonical: `${SITE_URL}/timeline`,
    pageType: "WebPage",
    noscriptHtml: `
      <main>
        <h1>Experience — Oussama Jdig</h1>
        <ul>
          <li><strong>Full Stack Developer</strong> at Optiza Work (Stage - 1 mois): Laravel &amp; React development, frontend optimization, relational databases.</li>
          <li><strong>Technicien spécialisé en Développement Digital</strong> at OFPPT (2024 — 2026): Frontend &amp; Backend web development, MVC &amp; Laravel, Git.</li>
        </ul>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> | <a href="/about">About</a> | <a href="/skills">Skills</a> | <a href="/projects">Projects</a> | <a href="/contact">Contact</a>
        </nav>
      </main>`,
  },
  "/contact": {
    slug: "contact",
    label: "Contact",
    title: "Contact Oussama Jdig | Full Stack Developer in Morocco",
    description:
      "Get in touch with Oussama Jdig, Full Stack Developer based in Agadir, Morocco, via contact form, email, or GitHub.",
    canonical: `${SITE_URL}/contact`,
    pageType: "ContactPage",
    noscriptHtml: `
      <main>
        <h1>Contact Oussama Jdig</h1>
        <p>Full Stack Developer in Agadir, Morocco. Email: <a href="mailto:${PERSONAL_BRAND.email}">${PERSONAL_BRAND.email}</a> | GitHub: <a href="${PERSONAL_BRAND.githubUrl}" rel="me noreferrer">${PERSONAL_BRAND.githubUrl}</a></p>
        <nav aria-label="Site navigation">
          <a href="/">Home</a> | <a href="/about">About</a> | <a href="/skills">Skills</a> | <a href="/projects">Projects</a> | <a href="/timeline">Experience</a>
        </nav>
      </main>`,
  },
};

export function getRouteSeo(pathname) {
  const normalized =
    pathname && pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  return SEO_ROUTES[normalized] ?? SEO_ROUTES["/"];
}

export function buildJsonLd(pathname) {
  const route = getRouteSeo(pathname);

  const personNode = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSONAL_BRAND.name,
    givenName: PERSONAL_BRAND.givenName,
    familyName: PERSONAL_BRAND.familyName,
    url: `${SITE_URL}/`,
    image: PERSONAL_BRAND.ogImage,
    jobTitle: PERSONAL_BRAND.jobTitle,
    description:
      "Oussama Jdig is a Full Stack Developer based in Agadir, Morocco, building web applications with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.",
    email: `mailto:${PERSONAL_BRAND.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Agadir",
      addressCountry: "MA",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "OFPPT",
    },
    knowsAbout: PERSONAL_BRAND.technologies,
    sameAs: [PERSONAL_BRAND.githubUrl, PERSONAL_BRAND.instagramUrl],
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "Oussama Jdig Portfolio",
    alternateName: "Oussama Jdig — Full Stack Developer Portfolio",
    description: SEO_ROUTES["/"].description,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
  };

  const webpageNode = {
    "@type": route.pageType,
    "@id": `${route.canonical}#webpage`,
    url: route.canonical,
    name: route.title,
    description: route.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
  };

  if (route.canonical === `${SITE_URL}/`) {
    webpageNode.mainEntity = { "@id": PERSON_ID };
  }

  const graph = [personNode, websiteNode, webpageNode];

  if (route.canonical !== `${SITE_URL}/`) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${route.canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: route.label,
          item: route.canonical,
        },
      ],
    });
  }

  if (route.canonical === `${SITE_URL}/projects`) {
    graph.push({
      "@type": "ItemList",
      "@id": `${route.canonical}#projects`,
      name: "Projects by Oussama Jdig",
      itemListElement: VERIFIED_PROJECTS_META.map((proj, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name: proj.name,
          description: proj.description,
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          author: { "@id": PERSON_ID },
          ...(proj.url ? { codeRepository: proj.url, url: proj.url } : {}),
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
