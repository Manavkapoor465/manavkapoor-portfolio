"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Wins" },
  { href: "#ai", label: "AI Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-glass border-b" : ""
      }`}
      style={{ borderColor: "var(--border)" }}
    >
      <div
        className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"
      >
        {/* Logo */}
        <a href="#" className="font-serif text-2xl tracking-tight" style={{ color: "var(--text)" }}>
          MK<span style={{ color: "var(--accent)" }}>.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium tracking-wide transition-colors duration-200"
              style={{
                color: active === l.href ? "var(--accent)" : "var(--text2)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  active === l.href ? "var(--accent)" : "var(--text2)")
              }
            >
              {l.label}
            </a>
          ))}

          {/* Theme toggle */}
          <button
            onClick={onToggle}
            className="w-9 h-9 rounded-full flex items-center justify-center text-base transition-all duration-200"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border2)",
              color: "var(--text)",
            }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>

          <a
            href="mailto:manavk894@gmail.com"
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200"
            style={{ background: "var(--accent)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--accent2)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "var(--accent)")
            }
          >
            Hire Me
          </a>
        </div>

        {/* Mobile: theme + burger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={onToggle}
            className="w-9 h-9 rounded-full flex items-center justify-center text-base"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border2)",
            }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
          >
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                background: "var(--text)",
                transform: menuOpen ? "rotate(45deg) translate(3px,3px)" : "",
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                background: "var(--text)",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-5 h-px transition-all duration-200"
              style={{
                background: "var(--text)",
                transform: menuOpen ? "rotate(-45deg) translate(3px,-3px)" : "",
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            background: "var(--bg2)",
            borderColor: "var(--border)",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 text-sm font-medium border-b"
              style={{
                color: "var(--text2)",
                borderColor: "var(--border)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:manavk894@gmail.com"
            className="block px-6 py-3 text-sm font-semibold"
            style={{ color: "var(--accent)" }}
          >
            Hire Me →
          </a>
        </div>
      )}
    </nav>
  );
}
