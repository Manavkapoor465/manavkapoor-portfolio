"use client";

const responsibilities = [
  "Led end-to-end operations management for rope access projects ensuring full safety compliance",
  "Conducted regular safety audits reinforcing a zero-incident culture across all teams",
  "Coordinated diverse teams and resources for efficient, on-time project execution",
  "Built and maintained streamlined inventory and equipment logistics systems",
  "Prepared comprehensive project reports enabling data-driven decisions for senior management",
  "Drove business outreach via LinkedIn and email, expanding the company's client network",
  "Handled client communications and maintained strong long-term relationships",
  "Oversaw store management and ensured accurate inventory control at all times",
];

const tags = [
  "Rope Access",
  "Safety Auditing",
  "Equipment Mgmt",
  "Client Relations",
  "Business Development",
  "Inventory Control",
  "Logistics",
  "Reporting",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-pad"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Career
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Professional Journey
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          Building depth through hands-on operational leadership.
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "var(--border2)" }}
          />

          {/* Main experience */}
          <div className="md:pl-16 relative">
            {/* Timeline dot */}
            <div
              className="absolute left-3.5 top-1 w-3 h-3 rounded-full hidden md:block"
              style={{
                background: "var(--accent)",
                border: "3px solid var(--bg2)",
                boxShadow: "0 0 12px rgba(79,127,255,0.5)",
              }}
            />

            <div
              className="rounded-2xl p-8"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2"
                    style={{ color: "var(--gold)" }}
                  >
                    Oct 2021 – Present · 4+ Years
                  </div>
                  <h3
                    className="font-serif text-2xl mb-1"
                    style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
                  >
                    Mekanchi Global Private Limited
                  </h3>
                  <p className="text-base font-medium" style={{ color: "var(--accent2)" }}>
                    Operations &amp; Projects Executive
                  </p>
                </div>
                <div
                  className="px-4 py-2 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(34,197,94,0.1)",
                    color: "#22c55e",
                    border: "1px solid rgba(34,197,94,0.3)",
                  }}
                >
                  ● Current Role
                </div>
              </div>

              {/* Responsibilities */}
              <div className="grid md:grid-cols-2 gap-3 mb-8">
                {responsibilities.map((r, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-sm leading-relaxed"
                    style={{ color: "var(--text2)" }}
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "var(--accent)" }}
                    />
                    {r}
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: "var(--surface2)",
                      border: "1px solid var(--border)",
                      color: "var(--text2)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education block */}
          <div className="md:pl-16 relative mt-8">
            <div
              className="absolute left-3.5 top-1 w-3 h-3 rounded-full hidden md:block"
              style={{
                background: "var(--gold)",
                border: "3px solid var(--bg2)",
              }}
            />
            <div
              className="rounded-2xl p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="text-xs font-bold tracking-widest uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                Education
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { degree: "B.Com Programme", inst: "Delhi University", year: "Graduate" },
                  { degree: "12th — CBSE Board", inst: "Senior Secondary", year: "Higher Secondary" },
                  { degree: "10th — CBSE Board", inst: "Secondary School", year: "Secondary" },
                ].map((e) => (
                  <div
                    key={e.degree}
                    className="p-4 rounded-xl"
                    style={{
                      background: "var(--bg3)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <div className="text-sm font-semibold mb-1" style={{ color: "var(--text)" }}>
                      {e.degree}
                    </div>
                    <div className="text-xs" style={{ color: "var(--text3)" }}>
                      {e.inst}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
