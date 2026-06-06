"use client";

const skills = [
  { name: "Project Planning", level: 90, icon: "🗂" },
  { name: "Operations Management", level: 92, icon: "⚙️" },
  { name: "Rope Access Coordination", level: 95, icon: "🧗" },
  { name: "Safety Auditing", level: 88, icon: "🛡" },
  { name: "Equipment Management", level: 90, icon: "🔧" },
  { name: "Team Coordination", level: 85, icon: "👥" },
  { name: "Client Coordination", level: 87, icon: "🤝" },
  { name: "Marketing & Biz Dev", level: 78, icon: "📈" },
  { name: "Inventory Control", level: 88, icon: "📦" },
  { name: "Logistics Management", level: 86, icon: "🚚" },
  { name: "Store Management", level: 85, icon: "🏬" },
  { name: "Reporting & Documentation", level: 91, icon: "📋" },
  { name: "CRM", level: 80, icon: "💬" },
];

const categories = [
  {
    title: "Operations & Safety",
    color: "var(--accent)",
    items: ["Project Planning", "Operations Management", "Safety Auditing", "Rope Access Coordination"],
  },
  {
    title: "People & Clients",
    color: "var(--gold)",
    items: ["Team Coordination", "Client Coordination", "CRM", "Marketing & Biz Dev"],
  },
  {
    title: "Logistics & Assets",
    color: "#22c55e",
    items: ["Equipment Management", "Inventory Control", "Logistics Management", "Store Management"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-pad"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Expertise
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Skills &amp; Capabilities
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          A versatile skillset spanning operations, safety, and business development.
        </p>

        {/* Category cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl p-6 card-hover"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-2 h-6 rounded-full mb-4"
                style={{ background: cat.color }}
              />
              <h3
                className="font-semibold text-base mb-4"
                style={{ color: "var(--text)" }}
              >
                {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--text2)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: cat.color }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skill bars */}
        <div
          className="rounded-2xl p-8"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <h3
            className="font-semibold mb-8"
            style={{ color: "var(--text)" }}
          >
            Proficiency Overview
          </h3>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
            {skills.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm flex items-center gap-2" style={{ color: "var(--text2)" }}>
                    <span>{s.icon}</span> {s.name}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>
                    {s.level}%
                  </span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--border)" }}
                >
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${s.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
