"use client";

const aiTools = [
  "ChatGPT", "Claude AI", "Notion AI", "Zapier", "Microsoft Copilot",
  "Trello AI", "Google Bard", "Canva AI", "Grammarly AI",
];

const automationOpps = [
  "Automated safety audit report generation",
  "Smart inventory reorder & alert systems",
  "AI-driven project risk identification",
  "Automated client follow-up sequences",
  "Real-time equipment tracking dashboards",
];

const futureSkills = [
  "Prompt engineering for ops workflows",
  "Data-driven project reporting",
  "No-code automation with Zapier / Make",
  "Digital communication strategy",
  "AI-assisted SOPs and documentation",
];

const learningHabits = [
  "Daily LinkedIn & YouTube learning",
  "Building AI-assisted SOPs",
  "Sharing knowledge with team leads",
  "Following industry AI newsletters",
];

export default function AIJourney() {
  return (
    <section
      id="ai"
      className="section-pad"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Future Ready
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          AI Learning Journey
        </h2>
        <p className="mb-10" style={{ color: "var(--text2)" }}>
          How AI can transform Operations &amp; Project Management — and how I&apos;m getting ahead of it.
        </p>

        <div
          className="rounded-2xl p-8 relative overflow-hidden"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border2)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 400,
              height: 400,
              background:
                "radial-gradient(circle, rgba(79,127,255,0.06) 0%, transparent 70%)",
              top: -100,
              right: -100,
            }}
          />

          <div className="relative z-10">
            <p
              className="text-base leading-relaxed max-w-2xl mb-8"
              style={{ color: "var(--text2)" }}
            >
              The future of operations isn&apos;t just human — it&apos;s{" "}
              <strong style={{ color: "var(--text)" }}>human + AI</strong>. I&apos;m
              actively upskilling in AI tools and automation to bring smarter,
              faster, and more scalable workflows to every project I manage.
            </p>

            {/* Tools */}
            <div className="mb-8">
              <h3
                className="font-semibold text-sm uppercase tracking-widest mb-4 flex items-center gap-2"
                style={{ color: "var(--text)" }}
              >
                <span>🛠</span> AI Tools I&apos;m Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                {aiTools.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      background: "rgba(79,127,255,0.1)",
                      border: "1px solid rgba(79,127,255,0.25)",
                      color: "var(--accent2)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3
                  className="font-semibold text-sm uppercase tracking-widest mb-4 flex items-center gap-2"
                  style={{ color: "var(--text)" }}
                >
                  <span>⚡</span> Automation Opportunities
                </h3>
                <ul className="space-y-2">
                  {automationOpps.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed"
                      style={{ color: "var(--text2)" }}
                    >
                      <span style={{ color: "var(--accent)", flexShrink: 0, marginTop: 2 }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className="font-semibold text-sm uppercase tracking-widest mb-4 flex items-center gap-2"
                  style={{ color: "var(--text)" }}
                >
                  <span>🚀</span> Future-Ready Skills
                </h3>
                <ul className="space-y-2">
                  {futureSkills.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed"
                      style={{ color: "var(--text2)" }}
                    >
                      <span style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className="font-semibold text-sm uppercase tracking-widest mb-4 flex items-center gap-2"
                  style={{ color: "var(--text)" }}
                >
                  <span>📚</span> Learning Mindset
                </h3>
                <ul className="space-y-2">
                  {learningHabits.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed"
                      style={{ color: "var(--text2)" }}
                    >
                      <span style={{ color: "#22c55e", flexShrink: 0, marginTop: 2 }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
