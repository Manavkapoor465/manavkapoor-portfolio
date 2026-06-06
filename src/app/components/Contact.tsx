"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const mailto = `mailto:manavk894@gmail.com?subject=${encodeURIComponent(
    form.subject || "Portfolio Enquiry"
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: "var(--bg2)" }}
    >
      <div className="max-w-6xl mx-auto">
        <span
          className="text-xs font-bold tracking-widest uppercase mb-3 block"
          style={{ color: "var(--accent)" }}
        >
          Contact
        </span>
        <h2
          className="font-serif text-4xl mb-3 tracking-tight"
          style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          Let&apos;s Connect
        </h2>
        <p className="mb-12" style={{ color: "var(--text2)" }}>
          Open to collaborations, projects, and conversations that matter.
        </p>

        <div
          className="rounded-2xl overflow-hidden"
          style={{
            border: "1px solid var(--border2)",
          }}
        >
          <div className="grid md:grid-cols-2">
            {/* Left info panel */}
            <div
              className="p-8 md:p-10"
              style={{ background: "var(--surface)" }}
            >
              <h3
                className="font-serif text-2xl mb-4"
                style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
              >
                Reach Out
              </h3>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "var(--text2)" }}
              >
                Whether it&apos;s a project opportunity, a professional question, or
                just a conversation — I&apos;d love to hear from you. I typically
                respond within 24 hours.
              </p>

              <div className="space-y-4">
                {[
                  { icon: "✉️", label: "Email", value: "manavk894@gmail.com", href: "mailto:manavk894@gmail.com" },
                  { icon: "📞", label: "Phone", value: "+91 98704 89830", href: "tel:+919870489830" },
                  { icon: "📍", label: "Location", value: "Delhi, India", href: "#" },
                  { icon: "💼", label: "LinkedIn", value: "Connect with me", href: "https://linkedin.com/in/manavkapoor" },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200"
                    style={{
                      background: "var(--bg3)",
                      border: "1px solid var(--border)",
                      color: "var(--text2)",
                      fontSize: "0.875rem",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--accent)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "var(--accent)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "var(--text2)";
                    }}
                  >
                    <span className="text-lg w-6 text-center">{c.icon}</span>
                    <div>
                      <div
                        className="text-xs uppercase tracking-wider mb-0.5"
                        style={{ color: "var(--text3)" }}
                      >
                        {c.label}
                      </div>
                      <div>{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right form panel */}
            <div
              className="p-8 md:p-10"
              style={{ background: "var(--bg3)", borderLeft: "1px solid var(--border)" }}
            >
              <h3
                className="font-semibold mb-6"
                style={{ color: "var(--text)" }}
              >
                Send a Message
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-xs uppercase tracking-wider mb-2"
                      style={{ color: "var(--text3)" }}
                    >
                      Your Name
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs uppercase tracking-wider mb-2"
                      style={{ color: "var(--text3)" }}
                    >
                      Email
                    </label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-xs uppercase tracking-wider mb-2"
                    style={{ color: "var(--text3)" }}
                  >
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project opportunity / Collaboration"
                    className="form-input"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs uppercase tracking-wider mb-2"
                    style={{ color: "var(--text3)" }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className="form-input"
                    style={{ resize: "none" }}
                  />
                </div>
                <a
                  href={mailto}
                  className="block w-full py-3 rounded-xl font-semibold text-sm text-white text-center transition-all duration-200"
                  style={{ background: "var(--accent)" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "var(--accent2)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "var(--accent)")
                  }
                >
                  Send Message →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
