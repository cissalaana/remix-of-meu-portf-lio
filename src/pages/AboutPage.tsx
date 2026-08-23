import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/useReveal";
import PageHeader from "@/components/PageHeader";

import anaPhoto from "@/assets/ana-photo.png";

const AboutPage = () => {
  useReveal();

  const timeline = [
    {
      year: "2026",
      title: "Designer Institucional e Editorial — Fundação Joaquim Nabuco (Fundaj) / Editora Massangana",
      desc: "Expansão e aplicação de lógicas de Design Systems (tipografia, grids e diretrizes de identidade) para além do ambiente digital, garantindo a consistência visual da comunicação institucional.\n\nDesenvolvimento e diagramação de manuais de marca e materiais editoriais utilizando InDesign e Illustrator, incluindo a formatação de artigos e a criação da capa da revista acadêmica Cadernos.",
    },
    { year: "2026", title: "Product Designer — CITi (Empresa Júnior)", desc: "Pesquisas qualitativas e quantitativas, sprints semanais, wireframes, protótipos de alta fidelidade e Design System." },
    { year: "2025", title: "Estagiária de Pesquisa — UFPE", desc: "Pesquisa sobre usabilidade, análise de normas ABNT, ergonomia e organização de documentação de projeto." },
    { year: "2025", title: "Designer — Alimentacast (Extensão)", desc: "Soluções visuais alinhadas com o público, desenvolvimento de peças no Figma e identidade visual consistente." },
    { year: "2024", title: "Monitoria Design de Jogos — UFPE", desc: "Orientação em testes de usabilidade, avaliação de relatórios e organização de oportunidades de ensino." },
    { year: "2023", title: "Graduação — Design (UFPE)", desc: "Bacharelado em Design pela Universidade Federal de Pernambuco (2023–2027)." },
  ];

  const values = [
    { icon: "🌱", title: "Impacto Social", desc: "Design tem o poder de mudar vidas. Priorizo projetos com propósito claro e alcance real." },
    { icon: "🔍", title: "Curiosidade", desc: "Antes de qualquer solução, mergulho nos problemas. A pesquisa é onde os melhores insights nascem." },
    { icon: "♿", title: "Acessibilidade", desc: "Bom design funciona para todos. Acessibilidade não é feature, é fundação." },
    { icon: "📊", title: "Dados + Empatia", desc: "Combino dados quantitativos com escuta qualitativa para tomar decisões bem fundamentadas." },
    { icon: "🤝", title: "Colaboração", desc: "Design não existe no vácuo. Os melhores produtos nascem de times multidisciplinares." },
    { icon: "🔄", title: "Iteração", desc: "Nenhum design está pronto na primeira versão. O ciclo de feedback é onde o produto evolui." },
  ];

  const skills = [
    { cat: "Design Tools", items: ["Figma", "Adobe XD", "Protopie", "Illustrator"] },
    { cat: "UX Methods", items: ["User Research", "Wireframing", "Prototyping", "Usability Testing", "Information Architecture", "Design Thinking"] },
    { cat: "Soft Skills", items: ["Facilitação", "Storytelling", "Design Critique", "Comunicação com Stakeholders", "Documentação", "Colaboração Multidisciplinar"] },
    { cat: "Dev Awareness", items: ["HTML/CSS básico", "Figma Handoff", "Design Tokens", "Design System", "Ergonomia Digital", "Heurísticas de Nielsen"] },
  ];

  return (
    <div className="page-enter">
      <PageHeader
        label="Sobre Mim"
        title="Oi, eu sou a"
        accent="Ana Letícia!"
        subtitle="Product Designer buscando criar experiências humanas, acessíveis e orientadas por dados — com foco em UX/UI, pesquisa com usuários e prototipação."
      />

      {/* Bio + Photo */}
      <section style={{ padding: "96px 48px" }} className="section-pad">
        <div className="about-grid" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div className="reveal" style={{ position: "relative" }}>
            <div style={{
              width: "100%", aspectRatio: "4/5", borderRadius: 16,
              overflow: "hidden", position: "relative",
            }}>
              <img src={anaPhoto} alt="Ana Letícia Cavalcanti Figueiredo" style={{
                width: "100%", height: "100%", objectFit: "cover",
              }} />
            </div>
            <div style={{ position: "absolute", bottom: -20, right: -20, width: 80, height: 80, borderRadius: 10, background: "hsl(var(--lavender-300))", zIndex: -1 }}/>
            <div style={{ position: "absolute", top: -16, left: -16, width: 48, height: 48, borderRadius: "50%", background: "hsl(var(--purple-400) / 0.45)", zIndex: -1 }}/>
          </div>

          <div>
            <p className="reveal font-body text-[0.72rem] font-medium text-primary tracking-[0.2em] uppercase mb-5">Quem sou eu</p>
            <h2 className="reveal reveal-d1 font-display font-semibold text-foreground leading-[1.2] mb-6" style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>
              Design com alma,{" "}
              <em className="text-primary">resultado com dados</em>
            </h2>
            {[
              "Sou estudante de Design na UFPE e Product Designer, com foco prático em pesquisa, prototipação, ideação de MVPs e construção de Design Systems. Minha prática de design é fundamentada em uma análise inicial rigorosa do cenário e do comportamento dos usuários, garantindo que toda decisão estratégica seja validada muito antes da primeira iteração visual de interface.",
              "Tenho experiência na liderança de projetos end-to-end, como o desenvolvimento de um aplicativo SaaS B2B gamificado estruturado com IA, e a idealização de um app focado em segurança feminina no campus integrado a dispositivos IoT. Acredito que o melhor design nasce da interseção entre a redução da carga cognitiva do usuário e a validação de modelos de negócios escaláveis.",
            ].map((text, i) => (
              <p key={i} className={`reveal reveal-d${i + 2} font-body text-[0.95rem] text-muted-foreground leading-[1.85] font-light mb-4`}>
                {text}
              </p>
            ))}

            <div className="reveal reveal-d4" style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 32 }}>
              <a href="https://drive.google.com/file/d/19X__uyhdq15QgKCtO3aC-48zisvP4BfR/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="font-body text-[0.82rem] font-semibold text-foreground no-underline inline-flex items-center gap-2" style={{
                padding: "13px 28px", borderRadius: 50, border: "1.5px solid currentColor", background: "transparent",
              }}>
                📄 &nbsp;Baixar Currículo
              </a>
              <a href="https://drive.google.com/drive/folders/1AYdCnWRMV2v1UFNGSRWEkJb3R6yFAL8F?usp=drive_link" target="_blank" rel="noopener noreferrer" className="font-body text-[0.82rem] font-semibold text-foreground no-underline inline-flex items-center gap-2" style={{
                padding: "13px 28px", borderRadius: 50, border: "1.5px solid currentColor", background: "transparent",
              }}>
                🎨 &nbsp;Portfólio Design Gráfico
              </a>
              <Link to="/contato" className="font-body text-[0.82rem] font-semibold text-primary no-underline inline-flex items-center gap-2" style={{
                padding: "13px 28px", borderRadius: 50, border: "1.5px solid hsl(var(--primary))", background: "transparent",
              }}>
                💬 &nbsp;Fale comigo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="section-pad bg-secondary" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium text-primary tracking-[0.2em] uppercase mb-[18px]">O que guia meu trabalho</p>
          <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-14" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
            Meus valores de design
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(280px,100%),1fr))", gap: 20 }}>
            {values.map((v, i) => (
              <div key={v.title} className={`reveal reveal-d${(i % 3) + 1} process-step bg-card text-card-foreground border border-border`} style={{
                padding: "32px 28px", borderRadius: 12,
              }}>
                <span style={{ fontSize: "1.6rem", display: "block", marginBottom: 16 }}>{v.icon}</span>
                <h3 className="font-display text-[1.3rem] font-semibold text-card-foreground mb-[10px]">{v.title}</h3>
                <p className="font-body text-[0.85rem] text-muted-foreground leading-[1.7] font-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-background" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium text-primary tracking-[0.2em] uppercase mb-[18px]">Trajetória</p>
          <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-14" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
            Minha jornada
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {timeline.map((item, i) => (
              <div key={`${item.year}-${i}`} className={`reveal reveal-d${(i % 4) + 1} timeline-item`}>
                <div className="timeline-dot"/>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ flex: 1 }}>
                    <h3 className="font-display text-[1.35rem] font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="font-body text-[0.88rem] text-muted-foreground leading-[1.7] font-light" style={{ whiteSpace: "pre-line" }}>{item.desc}</p>
                  </div>
                  <span className="font-display text-[1.1rem] font-semibold text-primary flex-shrink-0 pt-[2px]">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section-pad bg-secondary" style={{ padding: "96px 48px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <p className="reveal font-body text-[0.72rem] font-medium text-primary tracking-[0.2em] uppercase mb-[18px]">Ferramentas & Habilidades</p>
          <h2 className="reveal reveal-d1 font-display font-semibold text-foreground mb-14" style={{ fontSize: "clamp(1.8rem,3.5vw,2.8rem)" }}>
            O que eu domino
          </h2>
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {skills.map(({ cat, items }, i) => (
              <div key={cat} className={`reveal reveal-d${i + 1} bg-card text-card-foreground border border-border`} style={{
                padding: "26px 20px",
                borderRadius: 14,
              }}>
                <p className="font-body text-[0.72rem] font-semibold tracking-[0.18em] uppercase mb-[16px] text-primary">{cat}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {items.map((s) => (
                    <span key={s} className="about-skill-pill font-body">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
