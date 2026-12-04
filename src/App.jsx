import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import { Layout } from "@/components/site/Layout";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import Home from "@/pages/Home";

const About = lazy(() => import("@/pages/About"));
const Skills = lazy(() => import("@/pages/Skills"));
const Projects = lazy(() => import("@/pages/Projects"));
const Timeline = lazy(() => import("@/pages/Timeline"));
const Contact = lazy(() => import("@/pages/Contact"));

function LazyRoute({ children }) {
  return (
    <Suspense fallback={<LoadingScreen label="Loading section…" />}>
      {children}
    </Suspense>
  );
}

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<LazyRoute><About /></LazyRoute>} />
            <Route path="/skills" element={<LazyRoute><Skills /></LazyRoute>} />
            <Route path="/projects" element={<LazyRoute><Projects /></LazyRoute>} />
            <Route path="/timeline" element={<LazyRoute><Timeline /></LazyRoute>} />
            <Route path="/contact" element={<LazyRoute><Contact /></LazyRoute>} />
          </Route>
        </Routes>
      </Router>
    </LazyMotion>
  );
}
