const minerals = [
  { name: "Iron Ore", symbol: "Fe", pct: 85 },
  { name: "Copper", symbol: "Cu", pct: 72 },
  { name: "Rare Earth", symbol: "REE", pct: 60 },
  { name: "Lithium", symbol: "Li", pct: 45 },
];

const regions = ["Asia-Pacific", "Africa", "Middle East", "South America"];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl -translate-y-1/2"
        style={{ background: "var(--gradient-gold)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Footprint</div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Projects &{" "}
            <span className="text-gold">Operations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our operational footprint spans four continents, delivering critical minerals to global markets.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Mineral operations */}
          <div className="card-surface p-8">
            <h3
              className="text-2xl font-bold text-foreground mb-6"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Mineral Portfolio
            </h3>
            <div className="flex flex-col gap-5">
              {minerals.map((m) => (
                <div key={m.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded"
                        style={{
                          background: "hsl(var(--gold) / 0.15)",
                          color: "hsl(var(--gold))",
                          border: "1px solid hsl(var(--gold) / 0.3)",
                          fontFamily: "Rajdhani, sans-serif",
                        }}
                      >
                        {m.symbol}
                      </span>
                      <span className="text-foreground font-medium">{m.name} Mining</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{m.pct}%</span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "hsl(var(--surface-4))" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${m.pct}%`,
                        background: "var(--gradient-gold)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Regions */}
          <div className="flex flex-col gap-6">
            <div className="card-surface p-8">
              <h3
                className="text-2xl font-bold text-foreground mb-6"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                Key Operational Regions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {regions.map((region) => (
                  <div
                    key={region}
                    className="flex items-center gap-3 p-4 rounded"
                    style={{
                      background: "hsl(var(--surface-3))",
                      border: "1px solid hsl(var(--border))",
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: "hsl(var(--gold))" }}
                    />
                    <span className="text-sm text-foreground/90 font-medium">{region}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Investors */}
            <div
              id="investors"
              className="card-surface p-8"
              style={{ border: "1px solid hsl(var(--cyan) / 0.2)" }}
            >
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "Rajdhani, sans-serif", color: "hsl(var(--cyan-light))" }}
              >
                Investors & Partners
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                We collaborate with global industrial manufacturers, renewable energy companies, infrastructure developers, and government entities.
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {["Long-term mineral security", "Transparent supply chains", "Technological efficiency", "Sustainable growth"].map((p) => (
                  <div key={p} className="flex items-start gap-2 text-foreground/80">
                    <span className="text-cyan shrink-0">→</span>
                    {p}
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
