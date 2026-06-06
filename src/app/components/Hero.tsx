"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg" />

      {/* Radial glow blobs */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          background:
            "radial-gradient(circle, rgba(79,127,255,0.10) 0%, transparent 70%)",
          top: -150,
          right: -150,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(201,165,90,0.07) 0%, transparent 70%)",
          bottom: -100,
          left: -100,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          {/* Available badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-sm animate-fadeUp"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border2)",
              color: "var(--text2)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse-slow"
              style={{ background: "#22c55e" }}
            />
            Available for opportunities · Delhi, India
          </div>

          {/* Name */}
          <h1
            className="font-serif leading-none mb-4 animate-fadeUp-d1"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
              letterSpacing: "-0.03em",
              color: "var(--text)",
            }}
          >
            Manav
            <br />
            Kapoor
            <span style={{ color: "var(--accent)" }}>.</span>
          </h1>

          {/* Title */}
          <p
            className="text-xl font-semibold tracking-wide mb-5 animate-fadeUp-d2"
            style={{ color: "var(--gold)" }}
          >
            Operations &amp; Projects Executive
          </p>

          {/* Description */}
          <p
            className="text-lg leading-relaxed mb-8 max-w-xl animate-fadeUp-d3"
            style={{ color: "var(--text2)" }}
          >
            4+ years driving operational excellence in the Rope Access industry.
            Bridging safety compliance, team performance, and smart automation to
            deliver results that matter.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fadeUp-d4">
            <a
              href="#contact"
              className="px-7 py-3 rounded-xl font-semibold text-white transition-all duration-200 text-sm"
              style={{ background: "var(--accent)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--accent2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--accent)")
              }
            >
              Get in Touch
            </a>
            <a
              href="#experience"
              className="px-7 py-3 rounded-xl font-semibold transition-all duration-200 text-sm"
              style={{
                border: "1px solid var(--border2)",
                color: "var(--text)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.color = "var(--accent)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border2)";
                e.currentTarget.style.color = "var(--text)";
              }}
            >
              View Experience
            </a>
            <a
              href="/resume.pdf"
              className="px-7 py-3 rounded-xl font-semibold transition-all duration-200 text-sm"
              style={{
                border: "1px solid var(--gold)",
                color: "var(--gold)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(201,165,90,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              ↓ Download Resume
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-8 pt-8 animate-fadeUp-d4"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {[
              { num: "4+", label: "Years Experience" },
              { num: "13", label: "Core Skills" },
              { num: "100%", label: "Safety Focus" },
              { num: "∞", label: "Learning Mindset" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-serif text-3xl leading-none mb-1"
                  style={{ color: "var(--text)" }}
                >
                  {s.num}
                </div>
                <div
                  className="text-xs uppercase tracking-widest"
                  style={{ color: "var(--text3)" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text3)" }}>
          Scroll
        </span>
        <div
          className="w-px h-10"
          style={{ background: "linear-gradient(to bottom, var(--border2), transparent)" }}
        />
      </div>
    </section>
  );
}
