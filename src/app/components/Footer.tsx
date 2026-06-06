"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="border-t py-10 px-6"
      style={{ background: "var(--bg2)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div
            className="font-serif text-xl mb-1"
            style={{ color: "var(--text2)" }}
          >
            Manav Kapoor<span style={{ color: "var(--accent)" }}>.</span>
          </div>
          <div
            className="text-xs tracking-wider uppercase"
            style={{ color: "var(--gold)" }}
          >
            Operate Smart · Lead with Purpose · Build for Tomorrow
          </div>
        </div>
        <div className="flex items-center gap-6">
          {[
            { label: "About", href: "#about" },
            { label: "Skills", href: "#skills" },
            { label: "Experience", href: "#experience" },
            { label: "Contact", href: "#contact" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs transition-colors duration-200"
              style={{ color: "var(--text3)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text3)")
              }
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="text-xs" style={{ color: "var(--text3)" }}>
          © {year} Manav Kapoor · Delhi, India
        </p>
      </div>
    </footer>
  );
}
