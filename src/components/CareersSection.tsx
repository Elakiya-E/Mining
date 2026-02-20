const roles = [
  { title: "Mining Engineers", icon: "⚙️" },
  { title: "AI & Data Scientists", icon: "🧠" },
  { title: "Geologists", icon: "🪨" },
  { title: "Environmental Specialists", icon: "🌿" },
  { title: "Automation Engineers", icon: "🤖" },
];

const benefits = [
  "Innovation-driven culture",
  "Competitive compensation",
  "Global project exposure",
  "Continuous professional development",
];

export default function CareersSection() {
  return (
    <section id="careers" className="py-24 md:py-32" style={{ background: "hsl(var(--surface-2))" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-label mb-4">Join Us</div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-6"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Build the Future{" "}
              <span className="text-gold">With Us</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We are constantly looking for talented individuals who share our passion for innovation,
              sustainability, and engineering excellence. Join a team shaping the future of global industry.
            </p>

            {/* Roles */}
            <div className="flex flex-col gap-3 mb-8">
              {roles.map((role, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded card-glow cursor-pointer"
                  style={{
                    background: "hsl(var(--surface-3))",
                    border: "1px solid hsl(var(--border))",
                  }}
                >
                  <span className="text-xl">{role.icon}</span>
                  <span className="text-foreground font-medium">{role.title}</span>
                  <span
                    className="ml-auto text-xs px-2 py-0.5 rounded"
                    style={{
                      background: "hsl(var(--gold) / 0.1)",
                      color: "hsl(var(--gold))",
                    }}
                  >
                    Hiring
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 font-semibold tracking-wider rounded transition-all duration-300 hover:shadow-[var(--shadow-gold)] hover:-translate-y-0.5"
              style={{
                background: "var(--gradient-gold)",
                color: "hsl(var(--primary-foreground))",
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "1rem",
                letterSpacing: "0.08em",
              }}
            >
              Apply Now →
            </a>
          </div>

          {/* Benefits */}
          <div className="card-surface p-8">
            <h3
              className="text-2xl font-bold text-foreground mb-6"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              What We Offer
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="p-5 rounded text-center"
                  style={{
                    background: "hsl(var(--surface-3))",
                    border: "1px solid hsl(var(--border))",
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-full mx-auto mb-3 flex items-center justify-center text-sm font-bold"
                    style={{
                      background: "var(--gradient-gold)",
                      color: "hsl(var(--primary-foreground))",
                      fontFamily: "Rajdhani, sans-serif",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-foreground/90 text-sm font-medium">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
