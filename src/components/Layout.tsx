import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, Outlet } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Layout() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium ${
      isActive
        ? "bg-ink-700 text-parchment-100"
        : "text-ink-600 hover:text-ink-800 hover:bg-parchment-200"
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 bg-paper-texture">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-parchment-100/90 backdrop-blur-sm border-b border-parchment-300">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🎵</span>
            <span className="font-serif font-bold text-xl text-ink-800 group-hover:text-accent-gold transition-colors">
              {t("app.title")}
            </span>
            <span className="hidden sm:inline text-xs text-ink-400 font-light">
              {t("app.subtitle")}
            </span>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/timeline" className={linkClass}>
              {t("nav.timeline")}
            </NavLink>
            <NavLink to="/visualizer" className={linkClass}>
              {t("nav.visualizer")}
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              {t("nav.about")}
            </NavLink>
            <div className="ml-3 pl-3 border-l border-parchment-300">
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-ink-600"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav className="md:hidden border-t border-parchment-300 bg-parchment-100 p-4 flex flex-col gap-2">
            <NavLink to="/timeline" className={linkClass} onClick={() => setMenuOpen(false)}>
              {t("nav.timeline")}
            </NavLink>
            <NavLink to="/visualizer" className={linkClass} onClick={() => setMenuOpen(false)}>
              {t("nav.visualizer")}
            </NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setMenuOpen(false)}>
              {t("nav.about")}
            </NavLink>
            <div className="pt-2 border-t border-parchment-300">
              <LanguageSwitcher />
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-ink-800 text-parchment-300 py-6 text-center text-sm">
        <p className="font-serif">PitchLab · 音律探索实验室</p>
        <p className="text-ink-500 mt-1">v1.0.0 · Built with ♥ for music & math</p>
      </footer>
    </div>
  );
}
