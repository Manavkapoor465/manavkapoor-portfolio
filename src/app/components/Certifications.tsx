"use client";

const certs = [
  {
    title: "IRATA Level 1 — Rope Access",
    org: "IRATA International",
    year: "2022",
    status: "active",
    icon: "🧗",
  },
  {
    title: "Safety Management Certificate",
    org: "Add Organisation Here",
    year: "2023",
    status: "active",
    icon: "🛡",
  },
  {
    title: "Operations Management",
    org: "Add Organisation Here",
    year: "2024",
    status: "active",
    icon: "⚙️",
  },
  {
    title: "Add Your Certificate",
    org: "Organisation Name",
    year: "Year",
    status: "placeholder",
    icon: "📜",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-pad"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Credentials
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Certifications
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          Professional credentials — update these with your actual certifications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl p-5 card-hover"
              style={{
                background: "var(--surface)",
                border: `1px solid ${
                  c.status === "placeholder" ? "var(--border)" : "var(--border2)"
                }`,
                opacity: c.status === "placeholder" ? 0.6 : 1,
              }}
            >
              <div className="text-2xl mb-4">{c.icon}</div>
              <div
                className="text-sm font-semibold mb-2 leading-snug"
                style={{ color: "var(--text)" }}
              >
                {c.title}
              </div>
              <div className="text-xs mb-1" style={{ color: "var(--text3)" }}>
                {c.org}
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs" style={{ color: "var(--text3)" }}>
                  {c.year}
                </span>
                {c.status === "active" ? (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(34,197,94,0.1)",
                      color: "#22c55e",
                    }}
                  >
                    Active
                  </span>
                ) : (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: "var(--surface2)",
                      color: "var(--text3)",
                    }}
                  >
                    Add
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
