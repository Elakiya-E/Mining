const strengths = [
  { icon: "🤖", text: "AI-driven exploration modeling" },
  { icon: "🚛", text: "Autonomous mining fleets" },
  { icon: "🏭", text: "Smart processing plants" },
  { icon: "🌱", text: "ESG-compliant operations" },
  { icon: "📊", text: "Real-time production monitoring" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Bg accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: "var(--gradient-gold)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="section-label mb-4">Who We Are</div>
            <h2
              className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Next-Generation
              <br />
              <span className="text-gold">Mining Excellence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We are a next-generation mining company specializing in the exploration,
              extraction, and processing of high-value minerals essential for
              infrastructure, renewable energy, and advanced manufacturing.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              With a strong foundation in engineering excellence and digital
              transformation, we integrate automation, artificial intelligence, and
              sustainable practices into every stage of our operations.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-gold font-semibold tracking-wide hover:gap-4 transition-all duration-200"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Partner With Us →
            </a>
          </div>

          {/* Right: Strengths */}
          <div>
            <h3
              className="text-xl font-bold text-foreground mb-6 tracking-wide"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              Core Strengths
            </h3>
            <div className="flex flex-col gap-4">
              {strengths.map((s, i) => (
                <div
                  key={i}
                  className="card-surface card-glow flex items-center gap-4 p-4 cursor-default"
                  style={{ transitionProperty: "all" }}
                >
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center shrink-0 text-xl"
                    style={{ background: "hsl(var(--gold) / 0.12)" }}
                  >
                    {s.icon}
                  </div>
                  <span className="text-foreground/90 font-medium">{s.text}</span>
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: "hsl(var(--gold))" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
