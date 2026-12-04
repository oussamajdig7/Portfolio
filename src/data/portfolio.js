import { Github, Mail, Instagram } from "lucide-react";
import profileImage400 from "@/assets/profile-400.webp";
import profileImage800 from "@/assets/profile-800.webp";
import profileImageFallback from "@/assets/profile-800.jpg";
import chambreCardImage from "@/assets/chambreArtisana-card.webp";
import chambreFullImage from "@/assets/chambreArtisana-full.webp";
import universitaireCardImage from "@/assets/universitaire-card.webp";
import universitaireFullImage from "@/assets/universitaire-full.webp";
import syndicCardImage from "@/assets/gestionSyndic-card.webp";
import syndicFullImage from "@/assets/gestionSyndic-full.webp";

export const portfolio = {
  name: "Oussama Jdig",
  title: "Full Stack Developer",
  intro:
    "Full Stack Developer based in Agadir, Morocco. I build fast, accessible web experiences with React, Laravel, PHP, JavaScript, MySQL, and MongoDB.",
  location: "Agadir, Morocco",
  email: "jdigoussama7@gmail.com",
  socials: [
    { label: "Email", href: "mailto:jdigoussama7@gmail.com", Icon: Mail },
    { label: "GitHub", href: "https://github.com/oussamajdig7", Icon: Github, rel: "me noreferrer" },
    { label: "Instagram", href: "https://www.instagram.com/4_5fp?igsh=MTd6d3pqcGs0ZDFmNw==", Icon: Instagram },
  ],
  profileImageSrc: profileImage400,
  profileImage400,
  profileImage800,
  profileImageFallback,
  bannerImageSrc: "#",
  projects: [
    {
      title: "SyndicFlow – Gestion de Syndic Immobilier",
      description:
        "Plateforme SaaS moderne pour digitaliser et automatiser la gestion de copropriété. Centralise la gestion des immeubles, résidents, paiements et charges avec un dashboard financier intelligent et des graphiques interactifs.",
      tech: [
        "Laravel 13",
        "React 19",
        "PostgreSQL",
        "Tailwind CSS",
        "Zustand",
        "Recharts",
      ],
      imageCardSrc: syndicCardImage,
      imageSrc: syndicFullImage,
      imageWidth: 640,
      imageHeight: 642,
      fullWidth: 1280,
      fullHeight: 1285,
      repoUrl: "#",
      demoUrl: "#",
    },
    {
      title: "Chambre Artisana - Plateforme Web",
      description:
        "Plateforme web moderne développée avec Laravel pour la Chambre d'Artisanat. Elle permet aux artisans d'accéder aux actualités, services, et événements de la chambre tout en offrant un portail de communication interactif.",
      tech: ["Laravel 12", "Tailwind CSS 4.0", "MySQL", "Vite"],
      imageCardSrc: chambreCardImage,
      imageSrc: chambreFullImage,
      imageWidth: 640,
      imageHeight: 309,
      fullWidth: 1280,
      fullHeight: 618,
      repoUrl: "https://github.com/oussamajdig7/chambre_artisana",
      demoUrl: "#",
    },
    {
      title: "UniPortal - Système Universitaire",
      description:
        "UniPortal is a state-of-the-art University Administration Management platform. It bridges the gap between students and administration through a highly intuitive, user-friendly interface. With UniPortal, students can easily access important information about the university, such as course schedules, class rosters, and event calendars.",
      tech: [
        "React",
        "Laravel 12+",
        "Tailwind CSS",
        "PostgreSQL",
        "Filament v3+",
        "Inertia.js",
      ],
      imageCardSrc: universitaireCardImage,
      imageSrc: universitaireFullImage,
      imageWidth: 640,
      imageHeight: 312,
      fullWidth: 1280,
      fullHeight: 624,
      repoUrl: "https://github.com/alpha-045/univercity_system",
      demoUrl: "#",
    },
  ],
  skills: [
    {
      title: "Frontend",
      items: [
        { name: "HTML5/CSS3", level: 80 },
        { name: "BootStrap CSS", level: 79 },
        { name: "React", level: 50 },
        { name: "JavaScript", level: 66 },
      ],
    },
    {
      title: "Backend",
      items: [
        { name: "Laravel", level: 80 },
        { name: "MongoDB", level: 65 },
        { name: "PostgreSQL", level: 64 },
        { name: "MySQL", level: 75 },
      ],
    },
    {
      title: "Tooling",
      items: [
        { name: "Agile/Scrum", level: 75 },
        { name: "Git/GitHub", level: 85 },
        { name: "Figma", level: 67 },
        { name: "VS Code", level: 93 },
      ],
    },
  ],
  timeline: [
    {
      title: "Full Stack Developer",
      org: "Optiza Work",
      period: "Stage (1 mois)",
      bullets: [
        "Développement de fonctionnalités Full Stack en utilisant Laravel et React.",
        "Optimisation des performances Frontend et amélioration de l'interface utilisateur.",
        "Collaboration sur la conception et l'intégration de bases de données relationnelles.",
      ],
    },
    {
      title: "Technicien spécialisé en Développement Digital",
      org: "OFPPT",
      period: "2024 — 2026",
      bullets: [
        "Formation intensive sur le développement web moderne (Frontend & Backend).",
        "Conception d'applications web robustes avec l'architecture MVC et Laravel.",
        "Apprentissage des bonnes pratiques de codage et gestion de versions avec Git.",
      ],
    },
  ],
};
