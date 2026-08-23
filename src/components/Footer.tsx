import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground section-pad" style={{ padding: "40px 48px" }}>
    <div className="footer-inner" style={{
      display: "flex", alignItems: "center",
      justifyContent: "space-between", gap: 16, flexWrap: "wrap",
    }}>
      <Link to="/" className="font-display text-[1.25rem] text-background font-medium tracking-tight no-underline hover:opacity-90 transition-opacity">
        Ana Letícia ✦
      </Link>
      <p className="font-body text-[0.85rem] font-medium tracking-wide" style={{ color: "hsl(var(--background) / 0.9)" }}>
        © 2026 — Feito com ♡ e muito chocolate
      </p>
      <div style={{ display: "flex", gap: 24 }}>
        {[
          { label: "LinkedIn", href: "https://www.linkedin.com/in/ana-leticia-cavalcanti/" },
          { label: "Email", href: "mailto:anacavalcanti.figueiredo@gmail.com" },
        ].map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="font-body text-[0.85rem] font-medium tracking-wider no-underline transition-all hover:underline" style={{ color: "hsl(var(--background) / 0.85)" }}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
