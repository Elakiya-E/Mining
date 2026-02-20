const ecosystem = [
  "Industrial IoT sensors",
  "AI-based predictive analytics",
  "Real-time operational dashboards",
  "Drone surveillance & mapping",
  "Remote operations control centers",
];

const capabilities = [
  { icon: "🧬", title: "Digital Twin Modeling", desc: "Virtual replicas of mine operations for simulation and optimization." },
  { icon: "☁️", title: "Cloud Mine Management", desc: "Cloud-based systems for centralized, scalable mine management." },
  { icon: "📈", title: "Big Data Optimization", desc: "Harness vast data streams to drive operational efficiency gains." },
  { icon: "⚡", title: "Edge Computing", desc: "Real-time monitoring at the source for instant decision-making." },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="py-24 md:py-32 relative overflow-hidden">
      {/* Cyan accent */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
        style={{ background: "hsl(var(--cyan))" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Innovation</div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Technology &{" "}
            <span className="text-cyan">Smart Mining 4.0</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We operate under an integrated digital ecosystem where every process is connected, monitored, and optimized.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Ecosystem list */}
          <div
            className="card-surface p-8 rounded"
            style={{ border: "1px solid hsl(var(--cyan) / 0.2)" }}
          >
            <h3
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "Rajdhani, sans-serif", color: "hsl(var(--cyan-light))" }}
            >
              Integrated Digital Ecosystem
            </h3>
            <div className="flex flex-col gap-4">
              {ecosystem.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{
                      background: "hsl(var(--cyan) / 0.15)",
                      color: "hsl(var(--cyan-light))",
                      border: "1px solid hsl(var(--cyan) / 0.3)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-foreground/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Capabilities grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {capabilities.map((cap, i) => (
              <div key={i} className="card-surface card-glow p-6">
                <div className="text-3xl mb-3">{cap.icon}</div>
                <h4
                  className="text-lg font-bold text-foreground mb-2"
                  style={{ fontFamily: "Rajdhani, sans-serif" }}
                >
                  {cap.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
