import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import "./App.css";
import { ModDetail } from "./pages/Mod";
import { Home } from "./pages/Home";
import { Navbar } from "./components/navbar";
import { SiteFooter } from "./components/footer";
import { About } from "./pages/About";
import { Networks } from "./pages/Networks";
import { AdminPanel } from "./admin/panel";
import { Login } from "./admin/login";
import { ProtectedRoute } from "./components/ProtectedRoute";


const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let cancelled = false;
      let frame;
      let attempts = 0;
      let settle;

      const scrollToHash = () => {
        if (cancelled) return;
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (attempts < 60) {
          attempts += 1;
          frame = window.requestAnimationFrame(scrollToHash);
        }
      };

      frame = window.requestAnimationFrame(scrollToHash);
      settle = window.setTimeout(scrollToHash, 240);

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(frame);
        window.clearTimeout(settle);
      };
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return null;
};

const useReveal = () => {
  useEffect(() => {
    const elements = () => document.querySelectorAll("[data-reveal]:not(.is-in)");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements().forEach((element) => element.classList.add("is-in"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const scan = () => elements().forEach((element) => observer.observe(element));
    scan();

    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
};

const NotFound = () => (
  <main className="not-found shell">
    <h1>Página no encontrada</h1>
    <p>La dirección que buscas no existe en AbaddonBlog.</p>
    <a className="btn btn-primary" href="/">
      Volver al catálogo
    </a>
  </main>
);

function App() {
  useReveal();

  return (
    <Router>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
        <Route path="/mod/:id" element={<ModDetail />} />
        <Route path="/mod" element={<Navigate to="/mod/mod" replace />} />
        <Route path="/Home" element={<Navigate to="/" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Networks" element={<Networks />} />
        <Route path="/networks" element={<Networks />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter />
    </Router>
  );
}

export default App;
