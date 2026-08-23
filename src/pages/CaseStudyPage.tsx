import { useState, Fragment } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useReveal } from "@/hooks/useReveal";
import { PROJECTS, BrandColors } from "@/data/projects";
import { Dialog, DialogContent } from "@/components/ui/dialog";

// Returns true if a hex color is dark
const isDarkColor = (hex: string) => {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
};

// Convert hex to rgba
const hexToRgba = (hex: string, alpha: number) => {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

// Derive a full theme palette from brandColors or fallback to defaults
const getThemePalette = (brandColors?: BrandColors, fallbackColor?: string) => {
  const primary = brandColors?.primary || fallbackColor || "hsl(var(--lavender-300))";
  const secondary = brandColors?.secondary || "hsl(var(--purple-400))";
  const accent = brandColors?.accent || primary;

  return {
    primary,
    secondary,
    accent,
    // For text labels (like section labels)
    labelColor: primary,
    // For bullet dots, step numbers
    dotColor: primary,
    // For light backgrounds (cards, highlights)
    primaryBg: hexToRgba(primary, 0.08),
    primaryBgStrong: hexToRgba(primary, 0.18),
    primaryBorder: hexToRgba(primary, 0.2),
    primaryBorderStrong: hexToRgba(primary, 0.25),
    // For secondary card (solution)
    secondaryBg: hexToRgba(secondary, 0.1),
    secondaryBorder: hexToRgba(secondary, 0.25),
    secondaryText: secondary,
    // For metric values
    metricColor: primary,
    // Quote border
    quoteBorder: primary,
    // Persona accent
    personaAccentBg: hexToRgba(primary, 0.06),
    personaAccentBorder: hexToRgba(primary, 0.25),
    personaTagBg: hexToRgba(primary, 0.18),
    personaTagColor: primary,
    // Design principles circle bg
    principleCircleBg: hexToRgba(primary, 0.12),
    // Stakeholder dot
    stakeholderDot: primary,
    // Learnings dots alternate
    learningDot1: primary,
    learningDot2: secondary,
    // Table header
    tableHeaderBg: hexToRgba(primary, 0.06),
  };
};

// Lighten a hex color for text usage on light backgrounds
const darkenForText = (hex: string) => {
  const c = hex.replace("#", "");
  const r = Math.max(0, Math.floor(parseInt(c.substring(0, 2), 16) * 0.7));
  const g = Math.max(0, Math.floor(parseInt(c.substring(2, 4), 16) * 0.7));
  const b = Math.max(0, Math.floor(parseInt(c.substring(4, 6), 16) * 0.7));
  return `rgb(${r},${g},${b})`;
};

const CaseStudyPage = () => {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  useReveal();
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <div style={{ padding: "200px 48px", textAlign: "center" }}>
        <h1 className="font-display text-[3rem] text-foreground">Projeto não encontrado</h1>
        <button className="btn-fill" onClick={() => navigate("/projetos")} style={{ marginTop: 32, border: "1.5px solid currentColor", background: "transparent", padding: "14px 32px", borderRadius: 50 }}>
          <span className="font-body text-[0.82rem] font-semibold text-foreground">← Voltar para Projetos</span>
        </button>
      </div>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.id === id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const palette = getThemePalette(project.brandColors, project.color);
  const problemLabelColor = "hsl(var(--muted-foreground))";
  const solutionLabelColor = "hsl(var(--muted-foreground))";

  return (
    <div className="page-enter">
      {/* Hero */}
      {(() => {
        const dark = isDarkColor(project.color);
        const textPrimary = "hsl(var(--foreground))";
        const textSecondary = "hsl(var(--muted-foreground))";
        const textTertiary = "hsl(var(--foreground) / 0.85)";
        const textSub = "hsl(var(--muted-foreground) / 0.9)";
        const pillBg = "hsl(var(--card) / 0.6)";
        const pillLabel = "hsl(var(--muted-foreground) / 0.7)";

        return (
          <section style={{ padding: "160px 48px 80px", background: project.color, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 10% 90%, rgba(255,255,255,0.22) 0%, transparent 50%), radial-gradient(circle at 90% 10%, rgba(255,255,255,0.14) 0%, transparent 50%)`, pointerEvents: "none" }}/>
            <span className="float-a" style={{ position: "absolute", top: "25%", right: "10%", color: "rgba(255,255,255,0.5)", fontSize: 28, pointerEvents: "none" }}>✦</span>
            <span className="float-b" style={{ position: "absolute", bottom: "25%", left: "8%", color: "rgba(255,255,255,0.35)", fontSize: 16, pointerEvents: "none" }}>★</span>

            <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
                <button onClick={() => navigate("/projetos")} className="font-body text-[0.78rem] font-medium tracking-wider" style={{ background: "none", border: "none", padding: 0, color: textSecondary, cursor: "pointer" }}>
                  Projetos
                </button>
                <span style={{ color: textSecondary }}>→</span>
                <span className="font-body text-[0.78rem] font-medium" style={{ color: textTertiary }}>
                  {project.title}
                </span>
              </div>

              <span style={{ fontSize: "3rem", display: "block", marginBottom: 24 }}>{project.emoji}</span>
              <h1 className="font-display font-semibold tracking-tight leading-[1.05]" style={{ fontSize: "clamp(2.4rem,5.5vw,4.5rem)", marginBottom: 20, color: textPrimary }}>
                {project.title}
              </h1>
              <p className="font-body text-[1.1rem] font-light leading-[1.7]" style={{ color: textSub, maxWidth: 580 }}>
                {project.subtitle}
              </p>

              <div style={{ display: "flex", gap: 12, marginTop: 40, flexWrap: "wrap" }}>
                {[
                  { l: "Categoria", v: project.category },
                  { l: "Ano", v: project.year },
                  { l: "Papel", v: project.role },
                  { l: "Duração", v: project.duration },
                  { l: "Equipe", v: project.team },
                ].map(({ l, v }) => (
                  <div key={l} style={{
                    padding: "12px 22px",
                    background: pillBg, backdropFilter: "blur(8px)",
                    borderRadius: 50, display: "flex", flexDirection: "column", gap: 2,
                  }}>
                    <span className="font-body text-[0.62rem] font-semibold tracking-[0.12em] uppercase" style={{ color: pillLabel }}>{l}</span>
                    <span className="font-body text-[0.85rem] font-medium" style={{ color: textPrimary }}>{v}</span>
                  </div>
                ))}
                {project.prototypeUrl && (
                  <a
                    href={project.prototypeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[0.82rem] font-semibold no-underline inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5"
                    style={{
                      padding: "12px 24px",
                      background: "hsl(var(--foreground))",
                      color: "hsl(var(--background))",
                      borderRadius: 50,
                      boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                    }}
                  >
                    <span>🚀 Protótipo Navegável</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Overview */}
      <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-[18px]" style={{ color: palette.labelColor }}>Overview</p>
          <p className="reveal reveal-d1 font-body text-[1.15rem] leading-[1.85] font-light mb-16" style={{ color: "hsl(var(--muted-foreground))" }}>
            {project.overview}
          </p>

          <div className="cs-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
            <div className="reveal reveal-d1" style={{ padding: "40px 36px", borderRadius: 12, background: palette.primaryBg, border: `1px solid ${palette.primaryBorder}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: palette.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>🎯</div>
                <p className="font-body text-[0.7rem] font-semibold tracking-[0.18em] uppercase" style={{ color: problemLabelColor }}>Problema</p>
              </div>
              <p className="font-body text-[0.95rem] leading-[1.8] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>
                {project.problem}
              </p>
            </div>

            <div className="reveal reveal-d2" style={{ padding: "40px 36px", borderRadius: 12, background: palette.secondaryBg, border: `1px solid ${palette.secondaryBorder}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: palette.secondary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>💡</div>
                <p className="font-body text-[0.7rem] font-semibold tracking-[0.18em] uppercase" style={{ color: solutionLabelColor }}>Solução</p>
              </div>
              <p className="font-body text-[0.95rem] leading-[1.8] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Featured Image */}
          {project.featuredImage ? (
            <div className="reveal reveal-d2" style={{ marginTop: 48, borderRadius: 16, overflow: "hidden", position: "relative" }}>
              <div style={{
                position: "relative",
                background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
                borderRadius: 16,
                overflow: "hidden",
              }}>
                <img
                  src={project.featuredImage}
                  alt={`Destaque do projeto ${project.title}`}
                  style={{
                    width: "100%",
                    height: "auto",
                    maxHeight: 520,
                    objectFit: "cover",
                    display: "block",
                  }}
                  loading="lazy"
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  height: "40%",
                  background: `linear-gradient(to top, ${project.color}cc, transparent)`,
                  pointerEvents: "none",
                }} />
                <div style={{
                  position: "absolute", bottom: 24, left: 28,
                  display: "flex", alignItems: "center", gap: 10,
                }}>
                  <span style={{
                    padding: "8px 18px", borderRadius: 50,
                    background: "hsl(var(--card) / 0.9)", backdropFilter: "blur(8px)",
                    fontSize: "0.75rem", fontWeight: 600, color: "hsl(var(--foreground))",
                    letterSpacing: "0.04em",
                  }}>
                    ✦ Visão geral do projeto
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="reveal reveal-d2" style={{
              marginTop: 48, borderRadius: 16, overflow: "hidden",
              height: 360, background: `linear-gradient(135deg, ${project.color}33, ${project.color}66)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px dashed ${project.color}55`,
            }}>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: "2.5rem", display: "block", marginBottom: 12, opacity: 0.5 }}>📷</span>
                <p className="font-body text-[0.82rem] font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>
                  Adicione uma imagem destaque
                </p>
                <p className="font-body text-[0.68rem] font-light mt-1" style={{ color: "hsl(var(--muted-foreground) / 0.7)" }}>
                  featuredImage no projects.ts
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

            {/* Processo */}
      <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-[18px]" style={{ color: palette.labelColor }}>
            Processo de Design
          </p>
          <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-14" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
            Como chegamos lá
          </h2>

          {/* Process Image */}
          {project.processImage ? (
            <div className="reveal reveal-d2" style={{ borderRadius: 16, overflow: "hidden", cursor: "zoom-in" }} onClick={() => setZoomedImage(project.processImage!)}>
              <img
                src={project.processImage}
                alt={`Processo de design — ${project.title}`}
                style={{ width: "100%", height: "auto", objectFit: "contain", display: "block", borderRadius: 16 }}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="reveal reveal-d2" style={{
              borderRadius: 16, overflow: "hidden",
              height: 320, background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `2px dashed ${project.color}40`,
            }}>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: "2rem", display: "block", marginBottom: 12, opacity: 0.5 }}>🗺️</span>
                <p className="font-body text-[0.82rem] font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>
                  Adicione a imagem do processo
                </p>
                <p className="font-body text-[0.68rem] font-light mt-1" style={{ color: "hsl(var(--muted-foreground) / 0.7)" }}>
                  processImage no projects.ts
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

{/* Sprints */}
{project.sprints && project.sprints.length > 0 && project.sprints.map((sprint, sprintIdx) => (
        <Fragment key={sprintIdx}>
        <section
          className="section-pad"
          style={{
            padding: "96px 48px",
            background: sprintIdx % 2 === 0 ? "hsl(var(--secondary) / 0.4)" : "hsl(var(--background))",
          }}
        >
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <p className="reveal font-body text-[0.72rem] font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: palette.labelColor }}>
              {sprint.label}
            </p>
            <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-3" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              {sprint.title}
            </h2>
            {sprint.subtitle && (
              <p className="reveal reveal-d1 font-body text-[1.05rem] leading-[1.85] font-light mb-12" style={{ color: "hsl(var(--muted-foreground))" }}>
                {sprint.subtitle}
              </p>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
              {sprint.sections.map((section, secIdx) => {
                if (section.type === "text") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-3">{section.title}</h3>
                      )}
                      {section.text?.split("\n\n").map((paragraph, pIdx) => (
                        <p key={pIdx} className="font-body text-[0.95rem] leading-[1.85] font-light mb-4 last:mb-0" style={{ color: "hsl(var(--muted-foreground))" }}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  );
                }

                if (section.type === "bullets") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-4">{section.title}</h3>
                      )}
                      <ul style={{ display: "flex", flexDirection: "column", gap: 12, paddingLeft: 0, listStyle: "none" }}>
                        {section.items?.map((item, itemIdx) => {
                          const colonIdx = item.indexOf(":");
                          const hasBoldPrefix = colonIdx > 0 && colonIdx < 50;
                          return (
                            <li key={itemIdx} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                              <span style={{
                                width: 8, height: 8, borderRadius: "50%", marginTop: 8, flexShrink: 0,
                                background: palette.dotColor,
                              }} />
                              <span className="font-body text-[0.92rem] leading-[1.75] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>
                                {hasBoldPrefix ? (
                                  <><strong className="font-semibold text-foreground">{item.substring(0, colonIdx)}</strong>{item.substring(colonIdx)}</>
                                ) : item}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                }

                if (section.type === "link") {
                  return (
                    <div key={secIdx} className="reveal" style={{ marginTop: 20, marginBottom: 20 }}>
                      <a
                        href={section.link?.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-[0.88rem] font-semibold no-underline inline-flex items-center gap-3 transition-transform hover:-translate-y-0.5"
                        style={{
                          padding: "16px 32px",
                          borderRadius: 50,
                          background: palette.primary,
                          color: "#ffffff",
                          boxShadow: `0 6px 22px ${hexToRgba(palette.primary, 0.4)}`,
                        }}
                      >
                        <span style={{ fontSize: "1.1rem" }}>🚀</span>
                        <span>{section.link?.label || "Acessar Protótipo Navegável"}</span>
                        <span>↗</span>
                      </a>
                    </div>
                  );
                }

                if (section.type === "image") {
                  return (
                    <div key={secIdx} className="reveal" style={{ borderRadius: 16, overflow: "hidden", cursor: "zoom-in" }} onClick={() => section.image && setZoomedImage(section.image)}>
                      <img
                        src={section.image}
                        alt={section.imageCaption || section.caption || `Sprint ${sprintIdx + 1} imagem`}
                        style={{
                          width: "100%", height: "auto",
                          objectFit: "contain", display: "block", borderRadius: 16,
                        }}
                        loading="lazy"
                      />
                      {(section.imageCaption || section.caption) && (
                        <p className="font-body text-[0.78rem] font-light mt-3 text-center" style={{ color: "hsl(var(--muted-foreground))" }}>
                          {section.imageCaption || section.caption}
                        </p>
                      )}
                    </div>
                  );
                }
 
                if (section.type === "images") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-5">{section.title}</h3>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: section.images && section.images.length > 1 ? "1fr 1fr" : "1fr", gap: 16 }}>
                        {section.images?.map((img, imgIdx) => (
                          <div key={imgIdx} style={{ borderRadius: 16, overflow: "hidden", cursor: "zoom-in" }} onClick={() => setZoomedImage(img.src)}>
                            <img
                              src={img.src}
                              alt={img.caption || `Imagem ${imgIdx + 1}`}
                              style={{
                                width: "100%", height: 320,
                                objectFit: "cover", display: "block", borderRadius: 16,
                              }}
                              loading="lazy"
                            />
                            {img.caption && (
                              <p className="font-body text-[0.78rem] font-light mt-2 text-center" style={{ color: "hsl(var(--muted-foreground))" }}>
                                {img.caption}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (section.type === "cards") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-5">{section.title}</h3>
                      )}
                      <div className="cs-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        {section.cards?.map((card, cardIdx) => (
                          <div key={cardIdx} className={`reveal reveal-d${(cardIdx % 2) + 1}`} style={{
                            padding: "28px 24px", borderRadius: 12,
                            background: sprintIdx % 2 === 0 ? "hsl(var(--card))" : "hsl(var(--secondary) / 0.5)",
                            border: "1px solid hsl(var(--border))",
                          }}>
                            {card.icon && (
                              <span style={{ fontSize: "1.5rem", display: "block", marginBottom: 12 }}>{card.icon}</span>
                            )}
                            <h4 className="font-display text-[1rem] font-semibold text-foreground mb-2">{card.title}</h4>
                            <p className="font-body text-[0.85rem] leading-[1.7] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>{card.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (section.type === "table") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-5">{section.title}</h3>
                      )}
                      <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid hsl(var(--border))" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse" }}>
                          <thead>
                            <tr style={{ background: palette.tableHeaderBg }}>
                              {section.tableHeaders?.map((header, hIdx) => (
                                <th key={hIdx} className="font-body text-[0.8rem] font-semibold text-foreground" style={{ padding: "14px 16px", textAlign: "left", borderBottom: "1px solid hsl(var(--border))" }}>
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.tableRows?.map((row, rIdx) => (
                              <tr key={rIdx} style={{ borderBottom: rIdx < (section.tableRows?.length ?? 0) - 1 ? "1px solid hsl(var(--border))" : "none" }}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="font-body text-[0.82rem] leading-[1.6] font-light" style={{ padding: "14px 16px", color: cIdx === 0 ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))", fontWeight: cIdx === 0 ? 500 : 300 }}>
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                }

                if (section.type === "quote") {
                  return (
                    <div key={secIdx} className="reveal" style={{
                      borderLeft: `3px solid ${palette.quoteBorder}`,
                      paddingLeft: 28, paddingTop: 8, paddingBottom: 8,
                    }}>
                      {section.text?.split("\n\n").map((paragraph, pIdx) => (
                        <p key={pIdx} className="font-display text-[1.15rem] font-light leading-[1.8] italic mb-4 last:mb-0" style={{ color: "hsl(var(--muted-foreground))" }}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  );
                }

                if (section.type === "metrics") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-5">{section.title}</h3>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16 }}>
                        {section.metrics?.map((m, mIdx) => (
                          <div key={mIdx} style={{
                            padding: "28px 20px", textAlign: "center", borderRadius: 12,
                            background: sprintIdx % 2 === 0 ? "hsl(var(--card))" : "hsl(var(--secondary) / 0.5)",
                            border: "1px solid hsl(var(--border))",
                          }}>
                            <p className="font-display text-[2.2rem] font-semibold leading-none mb-2" style={{ color: palette.metricColor }}>{m.value}</p>
                            <p className="font-body text-[0.82rem] font-semibold text-foreground mb-1">{m.label}</p>
                            <p className="font-body text-[0.7rem] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>{m.sub}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                if (section.type === "personas") {
                  return (
                    <div key={secIdx} className="reveal">
                      {section.title && (
                        <h3 className="font-display text-[1.2rem] font-semibold text-foreground mb-5">{section.title}</h3>
                      )}
                      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                        {section.personas?.map((persona, pIdx) => (
                          <div key={pIdx} style={{
                            padding: "28px 24px", borderRadius: 12,
                            background: pIdx === 0 ? palette.personaAccentBg : (sprintIdx % 2 === 0 ? "hsl(var(--card))" : "hsl(var(--secondary) / 0.5)"),
                            border: pIdx === 0 ? `1.5px solid ${palette.personaAccentBorder}` : "1px solid hsl(var(--border))",
                          }}>
                            <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                              {persona.photo ? (
                                <img src={persona.photo} alt={persona.name} style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", flexShrink: 0, cursor: "zoom-in" }} onClick={() => setZoomedImage(persona.photo!)} />
                              ) : (
                                <div style={{ width: 72, height: 72, borderRadius: "50%", background: palette.principleCircleBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.5rem" }}>
                                  👤
                                </div>
                              )}
                              <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                                  <h4 className="font-display text-[1.1rem] font-semibold text-foreground">{persona.name}</h4>
                                  <span className="font-body text-[0.75rem] font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>{persona.age}</span>
                                  <span style={{
                                    padding: "4px 14px", borderRadius: 50, fontSize: "0.72rem", fontWeight: 600,
                                    background: pIdx === 0 ? palette.personaTagBg : hexToRgba(palette.secondary, 0.15),
                                    color: pIdx === 0 ? problemLabelColor : solutionLabelColor,
                                  }}>{persona.role}</span>
                                </div>
                                <p className="font-body text-[0.9rem] leading-[1.75] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>{persona.desc}</p>
                              </div>
                            </div>
                            {persona.journeyImage && (
                              <div style={{ marginTop: 16, borderRadius: 12, overflow: "hidden", cursor: "zoom-in" }} onClick={() => setZoomedImage(persona.journeyImage!)}>
                                <img src={persona.journeyImage} alt={`Jornada de ${persona.name}`} style={{ width: "100%", height: "auto", maxHeight: 300, objectFit: "contain", borderRadius: 12 }} loading="lazy" />
                                <p className="font-body text-[0.75rem] font-light mt-2 text-center" style={{ color: "hsl(var(--muted-foreground))" }}>Jornada do Usuário — {persona.name}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
            </div>
          </div>
        </section>

        {/* Stakeholders entre sprint ODS e Pesquisa */}
        {sprintIdx === 0 && project.stakeholders && project.stakeholders.length > 0 && (
          <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
            <div style={{ maxWidth: 900, margin: "0 auto" }}>
              <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-6" style={{ color: palette.labelColor }}>
                Stakeholders Envolvidos
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {project.stakeholders.map((s, i) => (
                  <div key={s} className={`reveal reveal-d${i + 1}`} style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "16px 20px", background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))", borderRadius: 8,
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: palette.stakeholderDot, flexShrink: 0 }}/>
                    <span className="font-body text-[0.88rem] font-normal" style={{ color: "hsl(var(--muted-foreground))" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        </Fragment>
      ))}

      {/* Metodologias */}
      <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-6" style={{ color: palette.secondary }}>
            Metodologias Aplicadas
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {project.methodologies.map((m, i) => (
              <span key={m} className={`reveal reveal-d${(i % 4) + 1}`} style={{
                padding: "10px 20px",
                border: `1.5px solid ${hexToRgba(palette.secondary, 0.4)}`,
                borderRadius: 50, fontSize: "0.82rem",
                fontWeight: 500, color: solutionLabelColor,
                background: hexToRgba(palette.secondary, 0.08),
              }}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="section-pad" style={{ padding: "96px 48px", background: "hsl(var(--secondary) / 0.4)" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-[18px]" style={{ color: palette.labelColor }}>Galeria</p>
            <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-12" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Telas & Mockups
            </h2>
            <div className="gallery-grid" style={{
              display: "grid",
              gridTemplateColumns: project.gallery.length === 2 ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
              gap: 20,
            }}>
              {project.gallery.map((item, i) => {
                const isImage = /\.(png|jpe?g|webp|svg|gif)$/i.test(item) || item.startsWith("http") || item.startsWith("/");
                return (
                  <div key={i} className="gallery-item reveal" style={{
                    height: project.gallery.length === 2 ? 380 : (i === 0 ? 320 : i === 3 ? 320 : 200),
                    gridColumn: project.gallery.length === 2 ? "span 1" : (i === 0 ? "span 2" : i === 3 ? "span 2" : "span 1"),
                    background: isImage ? "hsl(var(--card))" : item,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    position: "relative", overflow: "hidden", borderRadius: 12,
                    border: "1px solid hsl(var(--border))",
                    cursor: isImage ? "zoom-in" : "default",
                  }} onClick={() => isImage && setZoomedImage(item)}>
                    {isImage ? (
                      <img
                        src={item}
                        alt={`Mockup ${i + 1}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div style={{ width: "100%", height: "100%", position: "absolute", backgroundImage: `radial-gradient(circle at 30% 70%, rgba(255,255,255,0.2) 0%, transparent 50%)` }}/>
                        <div className="font-body text-[0.72rem] font-medium tracking-[0.08em] uppercase" style={{
                          border: "1.5px dashed rgba(255,255,255,0.4)", borderRadius: 8,
                          padding: "16px 24px", color: "rgba(255,255,255,0.7)",
                          zIndex: 1, position: "relative",
                        }}>
                          Mockup {i + 1}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Image Zoom Dialog */}
      <Dialog open={!!zoomedImage} onOpenChange={() => setZoomedImage(null)}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-2 bg-transparent border-none shadow-none" style={{ background: "transparent" }}>
          {zoomedImage && (
            <img
              src={zoomedImage}
              alt="Imagem ampliada"
              style={{ width: "100%", height: "auto", maxHeight: "85vh", objectFit: "contain", borderRadius: 12 }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Princípios de Design */}
      {project.designPrinciples && project.designPrinciples.length > 0 && (
        <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-[18px]" style={{ color: palette.labelColor }}>Princípios</p>
            <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-6" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Diretrizes de design aplicadas
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
              {project.designPrinciples.map((p, i) => (
                <div key={i} className={`reveal reveal-d${(i % 3) + 1}`} style={{
                  padding: "28px 28px", borderRadius: 12,
                  background: "hsl(var(--card))", border: "1px solid hsl(var(--border))",
                  display: "flex", gap: 20, alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                    background: palette.principleCircleBg, display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span className="font-display text-[0.82rem] font-bold" style={{ color: palette.primary }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h4 className="font-display text-[1.05rem] font-semibold text-foreground mb-1">{p.title}</h4>
                    <p className="font-body text-[0.88rem] leading-[1.7] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Aprendizados */}
      {project.learnings && project.learnings.length > 0 && (
        <section className="section-pad" style={{ padding: "96px 48px", background: "hsl(var(--secondary) / 0.4)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <p className="reveal font-body text-[0.72rem] font-medium tracking-[0.2em] uppercase mb-[18px]" style={{ color: palette.secondary }}>Reflexões</p>
            <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-10" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
              Aprendizados do projeto
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {project.learnings.map((l, i) => (
                <div key={i} className={`reveal reveal-d${(i % 3) + 1}`} style={{
                  display: "flex", gap: 18, alignItems: "flex-start",
                }}>
                  <span style={{
                    width: 10, height: 10, borderRadius: "50%", marginTop: 8, flexShrink: 0,
                    background: i % 2 === 0 ? palette.learningDot1 : palette.learningDot2,
                  }} />
                  <p className="font-body text-[1rem] leading-[1.8] font-light" style={{ color: "hsl(var(--muted-foreground))" }}>{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Próximo projeto */}
      <section className="bg-foreground relative overflow-hidden" style={{ padding: "80px 48px" }}>
        <div style={{ position: "absolute", inset: 0, background: nextProject.color, opacity: 0.08, pointerEvents: "none" }}/>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 28, position: "relative", zIndex: 1 }}>
          <div>
            <p className="font-body text-[0.7rem] font-medium tracking-[0.18em] uppercase mb-[14px]" style={{ color: "hsl(var(--background) / 0.6)" }}>
              Próximo Projeto
            </p>
            <h3 className="font-display font-semibold text-background" style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>
              {nextProject.title}
            </h3>
            <p className="font-body text-[0.88rem] font-light mt-2" style={{ color: "hsl(var(--background) / 0.7)" }}>
              {nextProject.subtitle}
            </p>
          </div>
          <button className="btn-fill font-body text-[0.82rem] font-semibold tracking-[0.07em]" onClick={() => navigate(`/projetos/${nextProject.id}`)} style={{
            border: "1.5px solid hsl(var(--background))", background: "transparent",
            padding: "16px 36px", borderRadius: 50, color: "hsl(var(--background))",
          }}>
            <span>Ver projeto →</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyPage;
