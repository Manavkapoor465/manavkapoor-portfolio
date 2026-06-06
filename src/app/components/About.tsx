"use client";

const details = [
  { icon: "🏢", label: "Current Company", value: "Mekanchi Global Private Limited" },
  { icon: "💼", label: "Role", value: "Operations & Projects Executive" },
  { icon: "📍", label: "Location", value: "Delhi, India" },
  { icon: "🎓", label: "Education", value: "B.Com — Delhi University" },
  { icon: "✉️", label: "Email", value: "manavk894@gmail.com" },
  { icon: "📞", label: "Phone", value: "+91 98704 89830" },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          About Me
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Who I Am
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          A dedicated professional building high-performance operations systems.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--text2)" }}
            >
              I am a results-driven Operations &amp; Projects Executive with over{" "}
              <strong style={{ color: "var(--text)" }}>
                4 years of experience
              </strong>{" "}
              in the Rope Access industry. I specialise in project planning,
              safety auditing, equipment management, and business development —
              combining operational rigour with a forward-looking mindset to
              create systems that scale.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text2)" }}
            >
              I thrive at the intersection of{" "}
              <strong style={{ color: "var(--text)" }}>
                people, process, and technology
              </strong>
              . Currently sharpening my edge with AI tools and automation to
              stay ahead of how operations will be managed in the future.
            </p>

            {/* Values pills */}
            <div className="flex flex-wrap gap-2">
              {[
                "Safety First",
                "Data-Driven",
                "Team Builder",
                "Process Oriented",
                "Future Ready",
              ].map((v) => (
                <span
                  key={v}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide"
                  style={{
                    background: "rgba(79,127,255,0.1)",
                    color: "var(--accent)",
                    border: "1px solid rgba(79,127,255,0.25)",
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Card */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {details.map((d, i) => (
              <div
                key={d.label}
                className="flex items-center gap-4 py-4"
                style={{
                  borderBottom:
                    i < details.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "var(--surface2)" }}
                >
                  {d.icon}
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-widest mb-0.5"
                    style={{ color: "var(--text3)" }}
                  >
                    {d.label}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ color: "var(--text)" }}
                  >
                    {d.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
