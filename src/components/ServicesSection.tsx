const services = [
  {
    icon: "🛰️",
    title: "Exploration & Geological Intelligence",
    description:
      "We use satellite imaging, 3D seismic mapping, and machine learning algorithms to identify high-potential mineral zones with precision and efficiency.",
    features: ["Satellite imaging", "3D seismic mapping", "ML algorithms"],
  },
  {
    icon: "⛏️",
    title: "Extraction & Mining Operations",
    description:
      "Our fleet includes autonomous haul trucks, GPS-guided drilling systems, and IoT-enabled heavy equipment for maximum efficiency.",
    features: ["Autonomous haul trucks", "GPS-guided drilling", "IoT equipment"],
  },
  {
    icon: "⚙️",
    title: "Mineral Processing",
    description:
      "Advanced mineral processing plants equipped with smart separation systems, automated quality control, and predictive maintenance using AI.",
    features: ["Smart separation", "Automated QC", "AI maintenance"],
  },
  {
    icon: "🔗",
    title: "Logistics & Supply Chain",
    description:
      "Blockchain-enabled mineral tracking ensuring full transparency from mine to market with end-to-end traceability.",
    features: ["Blockchain tracking", "Mine-to-market", "Full transparency"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32" style={{ background: "hsl(var(--surface-2))" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">What We Do</div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            End-to-end mining solutions powered by technology and driven by results.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="card-surface card-glow p-8 flex flex-col gap-5 group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded flex items-center justify-center text-2xl shrink-0"
                  style={{ background: "hsl(var(--gold) / 0.1)", border: "1px solid hsl(var(--gold) / 0.2)" }}
                >
                  {s.icon}
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-foreground mb-2 group-hover:text-gold transition-colors"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                {s.features.map((f, fi) => (
                  <span
                    key={fi}
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      background: "hsl(var(--cyan) / 0.1)",
                      color: "hsl(var(--cyan-light))",
                      border: "1px solid hsl(var(--cyan) / 0.2)",
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
