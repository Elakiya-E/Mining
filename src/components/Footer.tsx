export default function Footer() {
  return (
    <footer
      className="py-10 border-t border-border"
      style={{ background: "hsl(var(--surface-2))" }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded flex items-center justify-center"
            style={{ background: "var(--gradient-gold)" }}
          >
            <span
              className="text-primary-foreground font-black text-xs"
              style={{ fontFamily: "Rajdhani, sans-serif" }}
            >
              M
            </span>
          </div>
          <span
            className="font-bold text-base tracking-widest text-foreground"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            NEXORE <span className="text-gold">MINING</span>
          </span>
        </div>

        <p className="text-muted-foreground text-xs text-center">
          © {new Date().getFullYear()} Nexore Mining Corp. All rights reserved. Powering Industries. Mining the Future.
        </p>

        <div className="flex gap-6 text-xs text-muted-foreground">
          <a href="#" className="hover:text-gold transition-colors">Privacy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms</a>
          <a href="#" className="hover:text-gold transition-colors">ESG Report</a>
        </div>
      </div>
    </footer>
  );
}
