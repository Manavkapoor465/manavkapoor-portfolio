"use client";

const achievements = [
  {
    icon: "🛡",
    title: "Zero-Incident Projects",
    desc: "Successfully managed multiple rope access projects ensuring full safety compliance at every stage without any recordable incidents.",
    color: "#22c55e",
  },
  {
    icon: "🔍",
    title: "Safety Audit Champion",
    desc: "Conducted regular, rigorous safety audits that reinforced a zero-incident culture and raised team awareness across all job sites.",
    color: "var(--accent)",
  },
  {
    icon: "👥",
    title: "High-Performance Teams",
    desc: "Coordinated diverse teams and resources for efficient, on-time project execution — consistently meeting delivery timelines.",
    color: "var(--gold)",
  },
  {
    icon: "📦",
    title: "Streamlined Logistics",
    desc: "Built and maintained inventory and equipment logistics systems from scratch, reducing loss and improving asset utilisation.",
    color: "#a855f7",
  },
  {
    icon: "📊",
    title: "Data-Driven Reporting",
    desc: "Prepared comprehensive project reports enabling data-driven decisions for senior management and client stakeholders.",
    color: "#f59e0b",
  },
  {
    icon: "🚀",
    title: "Business Development",
    desc: "Drove business outreach via LinkedIn and email campaigns, expanding the company's client base and project pipeline.",
    color: "#ec4899",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section-pad"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Achievements
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Key Wins
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          Measurable outcomes delivered across safety, operations, and growth.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a) => (
            <div
              key={a.title}
              className="rounded-2xl p-6 card-hover"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                style={{
                  background: `${a.color}18`,
                  border: `1px solid ${a.color}35`,
                }}
              >
                {a.icon}
              </div>
              <h3
                className="font-semibold text-base mb-3"
                style={{ color: "var(--text)" }}
              >
                {a.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {a.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
