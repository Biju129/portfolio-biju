import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "@/data/projects";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const sectionLink = (hash) => (isHome ? hash : `/${hash}`);

  return (
    <header className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-8 flex items-center justify-between relative z-20">
      <Link
        to="/"
        className="font-display text-2xl font-extrabold text-primary tracking-tight"
        onClick={() => setMenuOpen(false)}
      >
        {profile.brand}
        <span className="text-on-surface-variant">.</span>
      </Link>

      <nav className="hidden md:flex items-center gap-10 font-label-bold uppercase text-primary">
        <a href={sectionLink("#work")} className="hover:opacity-60 transition-opacity">
          Work
        </a>
        <a href={sectionLink("#about")} className="hover:opacity-60 transition-opacity">
          About
        </a>
        <a href={sectionLink("#contact")} className="hover:opacity-60 transition-opacity">
          Contact
        </a>
      </nav>

      <a
        href={sectionLink("#contact")}
        className="hidden md:inline-flex font-label-bold uppercase border-b border-primary text-primary hover:opacity-60 transition-opacity"
      >
        Get in touch
      </a>

      <button
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((prev) => !prev)}
        className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-outline text-primary"
      >
        <span className="material-symbols-outlined">
          {menuOpen ? "close" : "menu"}
        </span>
      </button>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-margin-mobile right-margin-mobile bg-background border border-primary p-6 flex flex-col gap-5 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <a
            href={sectionLink("#work")}
            onClick={() => setMenuOpen(false)}
            className="font-label-bold uppercase text-primary"
          >
            Work
          </a>
          <a
            href={sectionLink("#about")}
            onClick={() => setMenuOpen(false)}
            className="font-label-bold uppercase text-primary"
          >
            About
          </a>
          <a
            href={sectionLink("#contact")}
            onClick={() => setMenuOpen(false)}
            className="font-label-bold uppercase text-primary"
          >
            Contact
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="font-label-bold uppercase text-on-surface-variant border-t border-outline-variant pt-4 inline-flex items-center justify-between"
          >
            GitHub
            <span className="material-symbols-outlined text-base">arrow_outward</span>
          </a>
        </div>
      )}
    </header>
  );
}
