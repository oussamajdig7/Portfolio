import { useEffect, useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { CustomCursor } from "@/components/site/CustomCursor";
import { SoundManager } from "@/components/site/SoundManager";
import { useTheme } from "@/hooks/useTheme";
import { useAudioStore } from "@/hooks/useAudio";
import { portfolio } from "@/data/portfolio";

const ROUTE_TITLES = {
  "/": `${portfolio.name} | ${portfolio.title}`,
  "/about": `About | ${portfolio.name}`,
  "/skills": `Skills | ${portfolio.name}`,
  "/projects": `Projects | ${portfolio.name}`,
  "/timeline": `Experience | ${portfolio.name}`,
  "/contact": `Contact | ${portfolio.name}`,
};

function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Mesh Gradient / Glows (CSS compositor-animated) */}
      <div className="animate-bg-blob-1 absolute -left-[10%] -top-[10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="animate-bg-blob-2 absolute -right-[10%] bottom-[10%] h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-[150px]" />
      <div className="animate-bg-blob-3 absolute left-1/2 top-1/2 h-[400px] w-[400px] rounded-full bg-[hsl(var(--accent))]/10 blur-[100px]" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.15] dark:opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--text)) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}

export function Layout() {
  const { isDark, toggleTheme, nextColor } = useTheme();
  const { isMuted, toggleMute } = useAudioStore();
  const location = useLocation();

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
    document.title = ROUTE_TITLES[location.pathname] ?? `${portfolio.name} | ${portfolio.title}`;
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-x-hidden w-full">
      <CustomCursor />
      <SoundManager />
      <AnimatedBackground />

      <Navbar
        brand={portfolio.name}
        items={items}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        nextColor={nextColor}
        isMuted={isMuted}
        onToggleMute={toggleMute}
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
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
