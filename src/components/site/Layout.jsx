import { useEffect, useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SoundManager } from "@/components/site/SoundManager";
import { useTheme } from "@/hooks/useTheme";
import { useAudioStore } from "@/hooks/useAudio";
import { portfolio } from "@/data/portfolio";
import { buildJsonLd, getRouteSeo } from "@/data/seo";

function setMetaTag(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonicalLink(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function setStructuredData(jsonLd) {
  let script = document.getElementById("structured-data");
  if (!script) {
    script = document.createElement("script");
    script.id = "structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

function ArchitecturalGrid() {
  return (
    <div
      aria-hidden="true"
      className="arch-grid-bg pointer-events-none fixed inset-x-0 top-0 -z-10 h-[540px]"
    />
  );
}

export function Layout() {
  const { isDark, toggleTheme, nextColor, currentAccentName } = useTheme();
  const { isMuted, toggleMute } = useAudioStore();
  const location = useLocation();
  const reduce = useReducedMotion();

  const items = useMemo(
    () => [
      { id: "/", label: "Home" },
      { id: "/about", label: "About" },
      { id: "/skills", label: "Skills" },
      { id: "/projects", label: "Projects" },
      { id: "/timeline", label: "Timeline" },
      { id: "/contact", label: "Contact" },
    ],
    [],
  );

  useEffect(() => {
    const seo = getRouteSeo(location.pathname);
    document.title = seo.title;
    setCanonicalLink(seo.canonical);
    setMetaTag("name", "description", seo.description);
    setMetaTag("property", "og:title", seo.title);
    setMetaTag("property", "og:description", seo.description);
    setMetaTag("property", "og:url", seo.canonical);
    setMetaTag("name", "twitter:title", seo.title);
    setMetaTag("name", "twitter:description", seo.description);
    setStructuredData(buildJsonLd(location.pathname));
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <CustomCursor />
      <SoundManager />
      <ArchitecturalGrid />

      <Navbar
        brand={portfolio.name}
        items={items}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        nextColor={nextColor}
        accentName={currentAccentName}
        isMuted={isMuted}
        onToggleMute={toggleMute}
      />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: "easeOut" }}
          >
            <Outlet />
          </m.div>
        </AnimatePresence>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
