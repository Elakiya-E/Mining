import heroMine from "@/assets/hero-mine.jpg";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroMine})` }}
      />
      {/* Overlay gradient */}
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      {/* Digital grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--cyan) / 0.4) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--cyan) / 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24 md:pt-32">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-12 bg-gold/60" />
          <span
            className="text-gold text-xs tracking-[0.3em] uppercase font-semibold"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Smart Mining 4.0
          </span>
          <div className="h-px w-12 bg-gold/60" />
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight"
          style={{ fontFamily: "Rajdhani, sans-serif" }}
        >
          Powering Industries.{" "}
          <span
            className="block"
            style={{
              background: "var(--gradient-gold)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Mining the Future.
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Advanced, sustainable, and technology-driven mining solutions delivering
          critical minerals for a smarter world.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="px-8 py-4 font-semibold tracking-wider rounded transition-all duration-300 hover:shadow-[var(--shadow-gold)] hover:-translate-y-0.5"
            style={{
              background: "var(--gradient-gold)",
              color: "hsl(var(--primary-foreground))",
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.08em",
            }}
          >
            Explore Our Operations
          </a>
          <a
            href="#"
            className="px-8 py-4 font-semibold tracking-wider rounded border border-foreground/30 text-foreground hover:border-gold/60 hover:text-gold transition-all duration-300"
            style={{
              fontFamily: "Rajdhani, sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.08em",
            }}
          >
            ↓ Download Company Profile
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: "25+", label: "Years Experience" },
            { value: "4", label: "Continents Active" },
            { value: "12M+", label: "Tonnes Processed" },
            { value: "99.8%", label: "Safety Record" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="stat-chip rounded p-4 text-center backdrop-blur-sm"
            >
              <div
                className="text-3xl font-bold text-gold"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-muted-foreground text-xs tracking-wide mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-muted-foreground text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gold/50" />
      </div>
    </section>
  );
}
