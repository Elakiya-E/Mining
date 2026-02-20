const envItems = [
  "Water recycling systems",
  "Renewable-powered operations",
  "Carbon emission reduction programs",
  "Land reclamation & biodiversity restoration",
];

const socialItems = [
  "Community development programs",
  "Local workforce empowerment",
  "Strict safety compliance standards",
];

const govItems = [
  "Transparent reporting",
  "International compliance frameworks",
  "Ethical sourcing policies",
];

const pillars = [
  { label: "Environmental", color: "var(--gradient-gold)", items: envItems, icon: "🌍" },
  { label: "Social", color: "var(--gradient-cyan)", items: socialItems, icon: "🤝" },
  { label: "Governance", color: "linear-gradient(135deg, hsl(270 50% 50%), hsl(270 40% 35%))", items: govItems, icon: "⚖️" },
];

export default function SustainabilitySection() {
  return (
    <section id="sustainability" className="py-24 md:py-32" style={{ background: "hsl(var(--surface-2))" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">ESG</div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Sustainability &{" "}
            <span className="text-gold">Responsible Mining</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We believe mining must power progress without compromising the planet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div key={i} className="card-surface card-glow p-8 flex flex-col gap-5">
              {/* Header bar */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded flex items-center justify-center text-xl"
                  style={{ background: pillar.color, opacity: 0.9 }}
                >
                  {pillar.icon}
                </div>
                <h3
                  className="text-xl font-bold text-foreground"
                  style={{ fontFamily: "Rajdhani, sans-serif" }}
                >
                  {pillar.label}
                </h3>
              </div>
              <div
                className="h-0.5 w-full"
                style={{ background: pillar.color, opacity: 0.6 }}
              />
              <ul className="flex flex-col gap-3">
                {pillar.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="text-gold mt-0.5 shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Safety callout */}
        <div
          id="safety"
          className="mt-12 rounded p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center"
          style={{
            background: "hsl(var(--surface-3))",
            border: "1px solid hsl(var(--gold) / 0.2)",
            boxShadow: "var(--shadow-gold)",
          }}
        >
          <div>
            <div className="section-label mb-3">Safety & Compliance</div>
            <h3
              className="text-3xl md:text-4xl font-bold text-foreground mb-4"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Safety is Engineered Into{" "}
              <span className="text-gold">Every Process</span>
            </h3>
            <p className="text-muted-foreground">
              Our Zero Harm Policy is not just a commitment — it's a system built into operations with technology, training, and culture.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: "🛡️", text: "Zero Harm Policy" },
              { icon: "📍", text: "Real-time worker tracking" },
              { icon: "🤖", text: "AI hazard detection" },
              { icon: "🥽", text: "VR safety training" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded"
                style={{ background: "hsl(var(--surface-4))" }}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm text-foreground/90">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
