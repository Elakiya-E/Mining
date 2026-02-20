import { useState } from "react";

const inquiryTypes = [
  "Business Partnership",
  "Investment Inquiry",
  "Career Opportunities",
  "Media & Press",
  "General Inquiry",
];

const offices = [
  { region: "Asia-Pacific", city: "Singapore" },
  { region: "Africa", city: "Johannesburg" },
  { region: "Middle East", city: "Dubai" },
  { region: "South America", city: "Lima" },
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    inquiry: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry. We'll be in touch shortly.");
    setForm({ name: "", company: "", email: "", inquiry: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 opacity-5 blur-3xl"
        style={{ background: "var(--gradient-gold)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Contact</div>
          <h2
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Let's Build the Future{" "}
            <span className="text-gold">Together</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to partner with a world-class mining company? Reach out to our team.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* HQ */}
            <div className="card-surface p-6">
              <h3
                className="text-lg font-bold text-gold mb-4"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                Corporate Headquarters
              </h3>
              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <span className="text-gold mt-0.5">📍</span>
                  <span>100 Mining District Avenue,<br />Global City, GC 00100</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold">📞</span>
                  <a href="tel:+10000000000" className="hover:text-foreground transition-colors">+1 (000) 000-0000</a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gold">📧</span>
                  <a href="mailto:info@nexoremining.com" className="hover:text-foreground transition-colors">info@nexoremining.com</a>
                </div>
              </div>
            </div>

            {/* Global offices */}
            <div className="card-surface p-6">
              <h3
                className="text-lg font-bold text-foreground mb-4"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                Global Offices
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {offices.map((o) => (
                  <div
                    key={o.region}
                    className="p-3 rounded text-sm"
                    style={{ background: "hsl(var(--surface-3))" }}
                  >
                    <div className="text-gold text-xs font-semibold mb-1" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                      {o.region}
                    </div>
                    <div className="text-muted-foreground">{o.city}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 card-surface p-8 flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                  Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Smith"
                  className="px-4 py-3 rounded text-sm text-foreground placeholder-muted-foreground outline-none focus:ring-1 focus:ring-gold transition-all"
                  style={{ background: "hsl(var(--surface-3))", border: "1px solid hsl(var(--border))" }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                  Company
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Your Company"
                  className="px-4 py-3 rounded text-sm text-foreground placeholder-muted-foreground outline-none focus:ring-1 focus:ring-gold transition-all"
                  style={{ background: "hsl(var(--surface-3))", border: "1px solid hsl(var(--border))" }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                Email *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="john@company.com"
                className="px-4 py-3 rounded text-sm text-foreground placeholder-muted-foreground outline-none focus:ring-1 focus:ring-gold transition-all"
                style={{ background: "hsl(var(--surface-3))", border: "1px solid hsl(var(--border))" }}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                Inquiry Type
              </label>
              <select
                value={form.inquiry}
                onChange={(e) => setForm({ ...form, inquiry: e.target.value })}
                className="px-4 py-3 rounded text-sm text-foreground outline-none focus:ring-1 focus:ring-gold transition-all appearance-none cursor-pointer"
                style={{ background: "hsl(var(--surface-3))", border: "1px solid hsl(var(--border))" }}
              >
                <option value="" disabled>Select inquiry type</option>
                {inquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs text-muted-foreground tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your project or inquiry..."
                className="px-4 py-3 rounded text-sm text-foreground placeholder-muted-foreground outline-none focus:ring-1 focus:ring-gold transition-all resize-none"
                style={{ background: "hsl(var(--surface-3))", border: "1px solid hsl(var(--border))" }}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 font-bold tracking-widest rounded transition-all duration-300 hover:shadow-[var(--shadow-gold)] hover:-translate-y-0.5 mt-2"
              style={{
                background: "var(--gradient-gold)",
                color: "hsl(var(--primary-foreground))",
                fontFamily: "Rajdhani, sans-serif",
                fontSize: "1rem",
                letterSpacing: "0.1em",
              }}
            >
              REQUEST A CONSULTATION
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
