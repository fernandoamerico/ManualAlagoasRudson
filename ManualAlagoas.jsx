import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════
//  CONFIGURAÇÃO — altere aqui antes de publicar
// ═══════════════════════════════════════════════════════════
const CONFIG = {
  linkProduto1: "https://pay.hotmart.com/T105966912A?bid=1780351587123",   // URL checkout Hotmart — Roteiro 7 Dias
  linkProduto2: "https://pay.hotmart.com/C106060694Q?bid=1780351562248",   // URL checkout Hotmart — Roteiro Kids
  whatsapp: "5582991025816",
  email: "contato@oquefazermaceio.com.br",
};

// ═══════════════════════════════════════════════════════════
//  SLOTS DE FOTO — substitua as strings pelas URLs reais
//  Dica: use imagens hospedadas no seu servidor ou CDN
// ═══════════════════════════════════════════════════════════
const FOTOS = {
  hero:      "./001.webp",  // SLOT_FOTO_01 — praia turquesa Alagoas 1200×600px
  geral:     "./FOTO_02_CASAL.webp",  // SLOT_FOTO_02 — casal/grupo na praia 800×400px
  familia:   "./FOTO_03_FAMILIA_PISCINA_NATURAL.webp",  // SLOT_FOTO_03 — família com crianças na praia 800×400px
  crianca:   "./FOTO_04_PISCINA_CRIANÇA.webp",  // SLOT_FOTO_04 — criança em piscina natural 600×320px
  maragogi:  "./FOTO_05_PISCINA_MARAGOGI.webp",  // SLOT_FOTO_05 — piscinas naturais Maragogi 800×320px
  milagres:  "./FOTO_06_BEACH_MILAGRES.webp",  // SLOT_FOTO_06 — beach club São Miguel dos Milagres 800×320px
  gunga:     "./FOTO_7_GUNGA.webp",  // SLOT_FOTO_07 — falésias ou buggy Gunga 800×320px
  bonus:     "./FOTO_08_RESTAURANTE.webp",  // SLOT_FOTO_08 — mesa restaurante/frutos do mar 800×400px
  equipe:    "./FOTO_09_EQUIPE.webp",  // SLOT_FOTO_09 — equipe Salt / Rudson em campo 800×480px
};

// ═══════════════════════════════════════════════════════════
//  DEPOIMENTOS — substitua com os textos reais dos compradores
// ═══════════════════════════════════════════════════════════
const DEPOIMENTOS = [
  {
    texto: "",
    nome: "Schirley Cruz",
    cidade: "Ribeirão Preto SP",
    badge: "Roteiro 7 Dias",
    badgeColor: "teal",
    imagem: "./imagem-depoimento-1.webp",
  },
  {
    texto: "",
    nome: "Gabi M.",
    cidade: "Minas Gerais",
    badge: "Roteiro Kids",
    badgeColor: "ouro",
    imagem: "./imagem-depoimento-2.webp",
  },
  {
    texto: "",
    nome: "Liliana Beker",
    cidade: "Portugal",
    badge: "Roteiro 7 Dias",
    badgeColor: "teal",
    imagem: "./imagem-depoimento-3.webp",
  },
];

// ═══════════════════════════════════════════════════════════
//  ESTILOS GLOBAIS (injetados via <style>)
// ═══════════════════════════════════════════════════════════
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    :root {
      --teal-deep: #0b4a44;
      --teal:      #1a7a6e;
      --teal-mid:  #2da090;
      --teal-lt:   #e3f5f3;
      --agua:      #6de0cc;
      --areia:     #f5efe6;
      --areia-d:   #e8dece;
      --coral:     #c85c35;
      --coral-lt:  #fdf1ec;
      --ouro:      #b8862a;
      --ouro-lt:   #fdf6e8;
      --text:      #1c1c1a;
      --text-s:    #5c5850;
      --branco:    #fdfcf9;
    }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--branco);
      color: var(--text);
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    img { display: block; width: 100%; height: auto; object-fit: cover; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: none; }
    }

    @keyframes pulseGold {
      0%, 100% { box-shadow: 0 0 0 0 rgba(184,134,42,0); }
      50%       { box-shadow: 0 0 0 6px rgba(184,134,42,0.15); }
    }

    @keyframes jiggleIcon {
      0% { transform: rotate(0deg) scale(1); }
      10% { transform: rotate(-12deg) scale(1.15); }
      20% { transform: rotate(12deg) scale(1.15); }
      30% { transform: rotate(-12deg) scale(1.15); }
      40% { transform: rotate(12deg) scale(1.15); }
      50% { transform: rotate(0deg) scale(1); }
      100% { transform: rotate(0deg) scale(1); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    .reveal-item {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity .65s ease, transform .65s ease;
    }
    .reveal-item.visible {
      opacity: 1;
      transform: none;
    }

    .wave-svg { display: block; width: 100%; line-height: 0; }

    /* FAQ */
    .faq-body-inner {
      overflow: hidden;
      transition: max-height .32s ease, padding-bottom .32s ease;
    }
  `}</style>
);

// ═══════════════════════════════════════════════════════════
//  HOOK — reveal no scroll
// ═══════════════════════════════════════════════════════════
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal-item");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ═══════════════════════════════════════════════════════════
//  COMPONENTES UTILITÁRIOS
// ═══════════════════════════════════════════════════════════

// Slot de foto — mostra placeholder até ter URL real
const FotoSlot = ({ src, alt, height = 240, label, style = {} }) => {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{ width: "100%", height, objectFit: "cover", display: "block", ...style }}
      />
    );
  }
  return (
    <div style={{
      width: "100%", height,
      background: "#e8dece",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 11, color: "#8c8070", fontStyle: "italic",
      textAlign: "center", padding: 16, lineHeight: 1.5,
      ...style
    }}>
      {label}
    </div>
  );
};

// Botão
const Btn = ({ href, children, variant = "teal", full = false, size = "lg", style = {} }) => {
  const variants = {
    teal:   { background: "var(--teal)",  color: "#fff", boxShadow: "0 6px 20px rgba(26,122,110,.28)" },
    coral:  { background: "var(--coral)", color: "#fff", boxShadow: "0 6px 20px rgba(200,92,53,.28)" },
    ouro:   { background: "var(--ouro)",  color: "#fff", boxShadow: "0 6px 20px rgba(184,134,42,.3)" },
    ghost:  { background: "transparent",  color: "rgba(255,255,255,.55)", border: "1px solid rgba(255,255,255,.2)" },
  };
  const sizes = {
    sm: { fontSize: 13, padding: "11px 20px" },
    lg: { fontSize: 15, padding: "16px 28px" },
    xl: { fontSize: 16, padding: "18px 32px" },
  };
  return (
    <a
      href={href}
      target={href && href.startsWith('#') ? "_self" : "_blank"}
      rel={href && href.startsWith('#') ? undefined : "noopener noreferrer"}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
        borderRadius: 4, cursor: "pointer",
        textDecoration: "none", transition: "all .2s",
        width: full ? "100%" : "auto",
        letterSpacing: ".01em",
        ...variants[variant],
        ...sizes[size],
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.filter = "brightness(0.92)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.filter = "none"; }}
    >
      {children}
    </a>
  );
};

// Eyebrow label
const Eyebrow = ({ children, color = "var(--teal)" }) => (
  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color, display: "block", marginBottom: 10 }}>
    {children}
  </span>
);

// Divisor linha
const SepLinha = ({ color = "var(--agua)" }) => (
  <div style={{ width: 40, height: 2, background: color, borderRadius: 2, marginBottom: 16 }} />
);

// Wave divisor
const Wave = ({ fill, fromFill }) => (
  <svg viewBox="0 0 375 32" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%", background: fromFill }}>
    <path d="M0,16 C125,32 250,0 375,16 L375,32 L0,32 Z" fill={fill} />
  </svg>
);

const WaveInv = ({ fill, fromFill }) => (
  <svg viewBox="0 0 375 32" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", width: "100%", background: fromFill }}>
    <path d="M0,16 C125,0 250,32 375,16 L375,32 L0,32 Z" fill={fill} />
  </svg>
);

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — HERO
// ═══════════════════════════════════════════════════════════
const Hero = () => (
  <section style={{ position: "relative", background: "var(--teal-deep)", overflow: "hidden" }}>
    {/* Fundo / foto */}
    <div style={{
      position: "absolute", inset: 0,
      background: FOTOS.hero
        ? `linear-gradient(180deg,rgba(11,74,68,.82) 0%,rgba(11,74,68,.55) 40%,rgba(11,74,68,.88) 100%), url(${FOTOS.hero}) center/cover no-repeat`
        : "linear-gradient(158deg,#071e1b 0%,#0b3d35 55%,#0d4840 100%)",
    }} />

    <div style={{ position: "relative", zIndex: 2, maxWidth: 680, margin: "0 auto", padding: "72px 24px 88px", textAlign: "center" }}>

      {/* Badge */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 7,
        border: "1px solid rgba(255,255,255,.18)", background: "rgba(255,255,255,.07)",
        borderRadius: 100, padding: "6px 18px", marginBottom: 32,
        fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,.68)",
        letterSpacing: ".08em", textTransform: "uppercase",
        animation: "fadeUp .8s ease both",
      }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--agua)" }} />
        @oquefazermaceio · Salt Receptivo
      </div>

      {/* Título */}
      <h1 style={{
        fontFamily: "'Lora', serif", fontWeight: 700,
        fontSize: "clamp(42px, 11vw, 72px)", lineHeight: 1.05,
        color: "#fff", marginBottom: 6,
        animation: "fadeUp .8s .1s ease both",
      }}>
        Manual de<br />
        <em style={{ fontStyle: "italic", color: "var(--agua)" }}>Alagoas</em>
      </h1>

      {/* Sub */}
      <p style={{
        fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,.6)",
        lineHeight: 1.75, margin: "20px auto 36px", maxWidth: 440,
        animation: "fadeUp .8s .2s ease both",
      }}>
        Os guias definitivos para viver <strong style={{ color: "rgba(255,255,255,.85)", fontWeight: 500 }}>Maceió, Maragogi, São Miguel dos Milagres e Gunga</strong> — com curadoria de quem opera turismo em Alagoas há mais de 12 anos.
      </p>

      <div style={{ animation: "fadeUp .8s .3s ease both" }}>
        <Btn href="#produtos" variant="coral" size="lg">
          Ver os roteiros ↓
        </Btn>
      </div>

      {/* Stats */}
      <div style={{
        display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap",
        marginTop: 56, paddingTop: 32,
        borderTop: "1px solid rgba(255,255,255,.1)",
        animation: "fadeUp .8s .4s ease both",
      }}>
        {[
          { val: "12+", label: "Anos de experiência\nem Alagoas" },
          { val: "620+", label: "Avaliações 5★\nTripAdvisor" },
          { val: "251K", label: "Seguidores\n@oquefazermaceio" },
        ].map(({ val, label }) => (
          <div key={val} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "'Lora', serif", fontSize: 34, fontWeight: 700, color: "var(--agua)", lineHeight: 1, marginBottom: 5 }}>{val}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,.42)", lineHeight: 1.5, whiteSpace: "pre-line" }}>{label}</div>
          </div>
        ))}
      </div>
    </div>

    <Wave fill="var(--areia)" fromFill="transparent" />
  </section>
);

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — PROBLEMA
// ═══════════════════════════════════════════════════════════
const Problema = () => {
  const dores = [
    { icon: "🌊", titulo: "Perdeu a maré", desc: "Chegou em Maragogi com maré cheia, não entrou nas piscinas naturais — e ainda pagou lancha, day use e almoço." },
    { icon: "🗺️", titulo: "Destinos errados no mesmo dia", desc: "São Miguel e Maragogi têm 215 km de diferença. Quem tenta fazer os dois acaba fazendo nenhum direito." },
    { icon: "🚗", titulo: "Transporte errado, custo dobrado", desc: "Pagou privativo onde a excursão resolvia — ou foi de excursão onde precisava da liberdade do carro locado." },
    { icon: "🧒", titulo: "Com crianças sem roteiro específico", desc: "Nem todo beach club tem estrutura para crianças. Nem toda maré baixa é segura para criança pequena entrar." },
  ];

  return (
    <section style={{ background: "var(--areia)", padding: "64px 24px" }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="reveal-item">
          <Eyebrow>Por que isso importa</Eyebrow>
          <SepLinha color="var(--coral)" />
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 7vw, 34px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 14, color: "var(--text)" }}>
            Alagoas parece simples.<br /><em style={{ fontStyle: "italic", color: "var(--coral)" }}>Não é.</em>
          </h2>
          <p style={{ fontSize: 15, color: "var(--text-s)", lineHeight: 1.75, marginBottom: 8 }}>
            Quem chega sem planejamento comete os mesmos erros — e paga em dinheiro, tempo e experiência desperdiçados.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 28 }}>
          {dores.map(({ icon, titulo, desc }) => (
            <div key={titulo} className="reveal-item" style={{
              display: "flex", gap: 14, alignItems: "flex-start",
              padding: 18, background: "#fff9f7",
              borderLeft: "3px solid var(--coral)", borderRadius: "0 4px 4px 0",
              border: "1px solid rgba(200,92,53,.12)", borderLeft: "3px solid var(--coral)",
            }}>
              <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0, marginTop: 1 }}>{icon}</span>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{titulo}</p>
                <p style={{ fontSize: 13, color: "var(--text-s)", lineHeight: 1.6 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — PRODUTOS (2 cards separados)
// ═══════════════════════════════════════════════════════════
const Produtos = () => {
  const ProdutoCard = ({ num, nome, nomeEm, corEm, descCurta, perfis, lista, linkHref, btnVariant, btnLabel, foto, fotoLabel, isNovo, checkColor, extraSlot }) => (
    <div className="reveal-item" style={{
      borderRadius: 12, overflow: "hidden",
      border: "1px solid var(--areia-d)",
      background: "var(--branco)",
      boxShadow: "0 4px 24px rgba(0,0,0,.08)",
      marginBottom: 20,
    }}>
      {/* Topo colorido */}
      <div style={{
        padding: "32px 28px 24px",
        background: num === 1
          ? "linear-gradient(135deg,#0b4a44 0%,#1a7a6e 100%)"
          : "linear-gradient(135deg,#5a2e0a 0%,#8b4a1a 100%)",
        position: "relative",
      }}>
        {isNovo && (
          <span style={{
            position: "absolute", top: 18, right: 18,
            background: "rgba(245,192,122,.15)", border: "1px solid rgba(245,192,122,.3)",
            color: "#f5c07a", fontSize: 10, fontWeight: 700,
            letterSpacing: ".1em", textTransform: "uppercase",
            padding: "4px 10px", borderRadius: 100,
          }}>Lançamento</span>
        )}
        <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(255,255,255,.45)", marginBottom: 10 }}>Roteiro 0{num}</p>
        <h3 style={{ fontFamily: "'Lora', serif", fontSize: 30, fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 4 }}>
          {nome}<br /><em style={{ fontStyle: "italic", color: corEm }}>{nomeEm}</em>
        </h3>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.48)", fontWeight: 300, marginBottom: 20 }}>{descCurta}</p>

        {/* Preço com âncora */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 16, color: "rgba(255,255,255,.5)" }}>R$</span>
            <span style={{ fontFamily: "'Lora', serif", fontSize: 52, fontWeight: 700, color: "#fff", lineHeight: 1 }}>97</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,.3)", textDecoration: "line-through" }}>de R$127</span>
            <span style={{
              fontSize: 11, fontWeight: 700, background: "rgba(109,224,204,.15)",
              border: "1px solid rgba(109,224,204,.3)", color: "var(--agua)",
              padding: "2px 10px", borderRadius: 100, letterSpacing: ".06em",
            }}>🔥 Promoção de lançamento</span>
          </div>
        </div>
      </div>

      {/* Foto produto */}
      <FotoSlot src={foto} alt={nome} height={200} label={fotoLabel} />

      {/* Corpo */}
      <div style={{ padding: "24px 28px 28px" }}>
        {/* Perfis */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
          {perfis.map((p) => (
            <span key={p} style={{
              fontSize: 11, fontWeight: 500, padding: "4px 12px", borderRadius: 100,
              background: num === 1 ? "var(--teal-lt)" : "var(--ouro-lt)",
              color: num === 1 ? "var(--teal-deep)" : "var(--ouro)",
            }}>{p}</span>
          ))}
        </div>

        {/* Lista */}
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9, marginBottom: 20 }}>
          {lista.map((item) => (
            <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14, color: "var(--text-s)", lineHeight: 1.5 }}>
              <span style={{ color: checkColor, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
              {item}
            </li>
          ))}
        </ul>

        {/* Slot extra (criança) */}
        {extraSlot && (
          <div style={{ marginBottom: 20, borderRadius: 8, overflow: "hidden" }}>
            <FotoSlot src={FOTOS.crianca} alt="Criança em piscina natural" height={160} label="[ SLOT_FOTO_04 — criança em piscina natural 600×320px ]" />
          </div>
        )}

        <Btn href={linkHref} variant={btnVariant} full size="lg">{btnLabel}</Btn>

        {/* Garantia */}
        <div style={{
          display: "flex", gap: 10, alignItems: "flex-start",
          background: "var(--teal-lt)", border: "1px solid rgba(45,160,144,.2)",
          borderRadius: 8, padding: "12px 14px", marginTop: 14,
        }}>
          <span style={{ fontSize: 18, flexShrink: 0, lineHeight: 1.3 }}>🛡️</span>
          <p style={{ fontSize: 12, color: "var(--teal-deep)", lineHeight: 1.6 }}>
            <strong>Garantia incondicional de 7 dias.</strong> Não gostou, devolvemos 100% — sem perguntas.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <section style={{ background: "var(--branco)", padding: "64px 24px" }} id="produtos">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="reveal-item" style={{ marginBottom: 40, textAlign: "center" }}>
          <Eyebrow>Escolha o seu roteiro</Eyebrow>
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 7vw, 36px)", fontWeight: 700, lineHeight: 1.15, color: "var(--text)" }}>
            Qual é o certo<br /><em style={{ fontStyle: "italic", color: "var(--coral)" }}>para você?</em>
          </h2>
        </div>

        {/* Produto 1 */}
        <ProdutoCard
          num={1}
          nome="Roteiro"
          nomeEm="7 Dias"
          corEm="var(--agua)"
          descCurta="Para casais, grupos e qualquer viajante"
          perfis={["💑 Casais", "🎉 Grupos", "✈️ Solo"]}
          lista={[
            "Guia completo de transporte por destino",
            "Checklist para a mala com links de compra",
            "Tábua de marés explicada dia a dia",
            "7 fichas de destino com atividades, gastronomia e custo estimado",
            "Resumo financeiro consolidado dos 7 dias",
            "Emergências e contatos úteis por bairro",
            "Acesso ao grupo exclusivo @oquefazermaceio",
          ]}
          linkHref={CONFIG.linkProduto1}
          btnVariant="teal"
          btnLabel="Quero o Roteiro 7 Dias — R$97"
          foto={FOTOS.geral}
          fotoLabel="[ SLOT_FOTO_02 — casal ou grupo de amigos curtindo praia em Alagoas — 800×400px ]"
          checkColor="var(--teal)"
          isNovo={false}
        />

        {/* Divisor visual entre produtos */}
        <div className="reveal-item" style={{
          display: "flex", alignItems: "center", gap: 16,
          margin: "32px 0", color: "var(--text-s)", fontSize: 12, fontWeight: 500,
        }}>
          <div style={{ flex: 1, height: 1, background: "var(--areia-d)" }} />
          <span style={{ whiteSpace: "nowrap", letterSpacing: ".08em", textTransform: "uppercase" }}>ou se você viaja com crianças</span>
          <div style={{ flex: 1, height: 1, background: "var(--areia-d)" }} />
        </div>

        {/* Produto 2 */}
        <ProdutoCard
          num={2}
          nome="Roteiro"
          nomeEm="Kids"
          corEm="#f5c07a"
          descCurta="Especialmente pensado para quem viaja com crianças"
          perfis={["👨‍👩‍👧 Famílias", "🧒 Crianças"]}
          lista={[
            "Destinos seguros e adequados para cada faixa etária",
            "Estrutura de beach clubs avaliada para crianças",
            "Maré e segurança explicados por faixa etária",
            "Restaurantes com menu infantil por dia",
            "Logística para grupos com crianças pequenas",
            "O que evitar com crianças em cada destino",
            "Resumo financeiro para família completa",
          ]}
          linkHref={CONFIG.linkProduto2}
          btnVariant="ouro"
          btnLabel="Quero o Roteiro Kids — R$97"
          foto={FOTOS.familia}
          fotoLabel="[ SLOT_FOTO_03 — família com crianças em piscina natural ou praia de Alagoas — 800×400px ]"
          checkColor="var(--ouro)"
          isNovo
          extraSlot
        />
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — OS 7 DIAS (simplificado)
// ═══════════════════════════════════════════════════════════
const Destinos = () => {
  const dias = [
    { num: "01", nome: "Chegada + Orla de Maceió", tag: "Maceió", tagCor: "mac", foto: null, fotoLabel: null },
    { num: "02", nome: "Praia de Ipioca", tag: "Litoral Norte", tagCor: "norte", foto: null, fotoLabel: null },
    { num: "03", nome: "Maragogi", tag: "Litoral Norte", tagCor: "norte", foto: FOTOS.maragogi, fotoLabel: "[ SLOT_FOTO_05 — piscinas naturais de Maragogi — 800×320px ]" },
    { num: "04", nome: "Maceió — Descanso", tag: "Maceió", tagCor: "mac", foto: null, fotoLabel: null },
    { num: "05", nome: "São Miguel dos Milagres", tag: "Litoral Norte", tagCor: "norte", foto: FOTOS.milagres, fotoLabel: "[ SLOT_FOTO_06 — beach club São Miguel dos Milagres — 800×320px ]" },
    { num: "06", nome: "Praia do Gunga", tag: "Litoral Sul", tagCor: "sul", foto: FOTOS.gunga, fotoLabel: "[ SLOT_FOTO_07 — falésias ou buggy Gunga — 800×320px ]" },
    { num: "07", nome: "Maceió — Retorno", tag: "Maceió", tagCor: "mac", foto: null, fotoLabel: null },
  ];

  const tagStyles = {
    norte: { background: "rgba(109,224,204,.12)", color: "var(--agua)", border: "1px solid rgba(109,224,204,.25)" },
    sul:   { background: "rgba(200,92,53,.12)",   color: "#f5a07a",     border: "1px solid rgba(200,92,53,.25)" },
    mac:   { background: "rgba(255,255,255,.08)", color: "rgba(255,255,255,.55)", border: "1px solid rgba(255,255,255,.12)" },
  };

  return (
    <section style={{ background: "var(--teal-deep)", padding: "64px 24px" }} id="destinos">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>

        <div className="reveal-item" style={{ marginBottom: 40 }}>
          <Eyebrow style={{ color: "var(--agua)" }}>Os 7 dias</Eyebrow>
          <SepLinha />
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 7vw, 36px)", fontWeight: 700, lineHeight: 1.15, color: "#fff", marginBottom: 14 }}>
            Tudo planejado<br /><em style={{ fontStyle: "italic", color: "var(--agua)" }}>para você.</em>
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)", lineHeight: 1.75, maxWidth: 480 }}>
            Destinos curados, restaurantes selecionados, atividades com custo estimado, checklist de maré e muito mais — organizado dia a dia para você não precisar pesquisar nada.
          </p>
        </div>

        {dias.map(({ num, nome, tag, tagCor, foto, fotoLabel }) => (
          <div key={num}>
            <div className="reveal-item" style={{
              display: "flex", gap: 16, alignItems: "flex-start",
              background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)",
              borderRadius: 8, padding: "18px 20px", marginBottom: 10,
            }}>
              <div style={{ fontFamily: "'Lora', serif", fontSize: 26, fontWeight: 700, color: "var(--agua)", lineHeight: 1, flexShrink: 0, width: 36 }}>{num}</div>
              <div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 6 }}>{nome}</p>
                <span style={{ fontSize: 10, fontWeight: 600, padding: "3px 10px", borderRadius: 100, ...tagStyles[tagCor] }}>{tag}</span>
              </div>
            </div>

            {foto !== undefined && fotoLabel && (
              <div className="reveal-item" style={{ borderRadius: 8, overflow: "hidden", marginBottom: 10 }}>
                <FotoSlot src={foto} alt={nome} height={200} label={fotoLabel} />
              </div>
            )}
          </div>
        ))}

        {/* Resumo do que está incluso */}
        <div className="reveal-item" style={{
          marginTop: 24, padding: "20px 22px",
          background: "rgba(109,224,204,.07)", border: "1px solid rgba(109,224,204,.18)",
          borderRadius: 8,
        }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,.65)", lineHeight: 1.75, textAlign: "center" }}>
            Cada dia inclui: <strong style={{ color: "#fff" }}>destino · horário de saída · beach clubs · atividades · gastronomia · custo estimado por pessoa</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — BÔNUS
// ═══════════════════════════════════════════════════════════
const Bonus = () => {
  const itens = [
    { icon: "🍽️", cor: "var(--teal-lt)", titulo: "Restaurantes por categoria e bairro", desc: "Sandubaria, churrascaria, pizza, regional, frutos do mar, cafeterias — organizados por Pajuçara, Ponta Verde, Jatiúca e mais." },
    { icon: "🏖️", cor: "var(--coral-lt)", titulo: "Beach clubs por destino", desc: "Lista completa de beach clubs — Ipioca, Maragogi, São Miguel, Gunga — com horários e diferenciais." },
    { icon: "⭐", cor: "var(--ouro-lt)", titulo: "Nossos favoritos pessoais", desc: "A seleção dos restaurantes que a equipe Salt frequenta e garante. Esses a gente indica com orgulho." },
    { icon: "🏨", cor: "#f0eaff", titulo: "Hotéis, pousadas e hostels", desc: "Opções curadas em diferentes faixas de preço — de Maceió à Rota dos Milagres e Maragogi." },
    { icon: "💬", cor: "var(--areia)", titulo: "Grupo VIP de Maceió no WhatsApp", desc: "Informações de maré em tempo real, eventos e suporte direto da equipe @oquefazermaceio." },
  ];

  return (
    <section style={{ background: "var(--areia)", padding: "64px 24px" }} id="bonus">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <div className="reveal-item">
          <Eyebrow style={{ color: "var(--ouro)" }}>Bônus exclusivo</Eyebrow>
          <SepLinha color="var(--ouro)" />
          <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(26px, 7vw, 34px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 8, color: "var(--text)" }}>
            Grátis para quem<br /><em style={{ fontStyle: "italic", color: "var(--ouro)" }}>compra qualquer roteiro</em>
          </h2>
        </div>

        <div className="reveal-item" style={{
          borderRadius: 12, overflow: "hidden",
          border: "1px solid var(--areia-d)",
          background: "var(--branco)",
          boxShadow: "0 4px 24px rgba(0,0,0,.08)",
          marginTop: 24,
        }}>
          {/* Topo bônus */}
          <div style={{ background: "var(--ouro-lt)", padding: "28px 28px 20px", borderBottom: "1px solid var(--areia-d)" }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--ouro)", marginBottom: 10 }}>✦ PDF Bônus</div>
            <h3 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(20px, 5vw, 26px)", fontWeight: 700, lineHeight: 1.15, color: "var(--text)", marginBottom: 10 }}>
              Guia Completo de<br /><em style={{ fontStyle: "italic", color: "var(--ouro)" }}>Gastronomia e Hospedagem</em>
            </h3>
            <p style={{ fontSize: 14, color: "var(--text-s)", lineHeight: 1.7 }}>
              Não é uma lista genérica do Google. É o que a equipe do @oquefazermaceio vai quando está fora de serviço.
            </p>

            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: "rgba(184,134,42,.1)", border: "1px solid rgba(184,134,42,.2)", borderRadius: 8, padding: "14px 16px", marginTop: 18 }}>
              <span style={{ fontSize: 18, flexShrink: 0, lineHeight: 1.3 }}>📅</span>
              <p style={{ fontSize: 13, color: "var(--text-s)", lineHeight: 1.65 }}>
                <strong style={{ color: "var(--ouro)" }}>Liberado no 8º dia após a compra</strong> — quando você já está planejando os detalhes e vai precisar exatamente disso. Junto com o Grupo VIP no WhatsApp.
              </p>
            </div>
          </div>

          {/* Foto bônus */}
          <FotoSlot src={FOTOS.bonus} alt="Gastronomia Maceió" height={200} label="[ SLOT_FOTO_08 — mesa de restaurante em Maceió ou prato de frutos do mar — 800×400px ]" />

          {/* Itens */}
          <div style={{ padding: "24px 28px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {itens.map(({ icon, cor, titulo, desc }, i) => (
                <div key={titulo} style={{ display: "flex", gap: 14, alignItems: "flex-start", paddingBottom: i < itens.length - 1 ? 16 : 0, borderBottom: i < itens.length - 1 ? "1px solid var(--areia-d)" : "none" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 8, background: cor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{titulo}</p>
                    <p style={{ fontSize: 13, color: "var(--text-s)", lineHeight: 1.55 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — DEPOIMENTOS
// ═══════════════════════════════════════════════════════════
const Depoimentos = () => (
  <section style={{ background: "var(--branco)", padding: "64px 24px" }} id="depoimentos">
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div className="reveal-item" style={{ textAlign: "center", marginBottom: 32 }}>
        <Eyebrow>Prova social</Eyebrow>
        <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(24px, 6vw, 32px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 8, color: "var(--text)" }}>
          O que dizem quem<br /><em style={{ fontStyle: "italic", color: "var(--coral)" }}>viajou com a gente</em>
        </h2>
      </div>
      <div className="reveal-item" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 18, color: "#e8a020", letterSpacing: 4, marginBottom: 6 }}>★★★★★</div>
        <p style={{ fontSize: 11, color: "var(--text-s)", marginBottom: 32 }}>620+ avaliações 5 estrelas · TripAdvisor · Maceió</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {DEPOIMENTOS.map(({ texto, nome, cidade, badge, badgeColor, imagem }, i) => (
          <div key={i} className="reveal-item" style={{
            background: "var(--areia)", borderRadius: 10,
            padding: "26px 24px 22px", border: "1px solid var(--areia-d)",
            position: "relative", boxShadow: "0 4px 24px rgba(0,0,0,.06)",
          }}>
            <div style={{ fontFamily: "'Lora', serif", fontSize: 64, color: "var(--areia-d)", position: "absolute", top: 2, left: 18, lineHeight: 1.2, userSelect: "none" }}>"</div>
            {imagem && (
              <img src={imagem} alt={`Depoimento ${i + 1}`} style={{ width: "100%", borderRadius: 8, marginTop: 12, marginBottom: 16, objectFit: "cover" }} />
            )}
            <p style={{ fontSize: 14, lineHeight: 1.8, color: "var(--text-s)", marginTop: imagem ? 0 : 18, position: "relative", zIndex: 1, fontStyle: "italic" }}>{texto}</p>
            <div style={{ width: 28, height: 1, background: "var(--areia-d)", margin: "16px 0 12px" }} />
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{nome}</p>
            <p style={{ fontSize: 12, color: "var(--text-s)", marginTop: 2 }}>{cidade}</p>
            <span style={{
              display: "inline-block", marginTop: 10, fontSize: 10, fontWeight: 600,
              letterSpacing: ".08em", textTransform: "uppercase", padding: "3px 10px", borderRadius: 100,
              background: badgeColor === "teal" ? "var(--teal-lt)" : "var(--ouro-lt)",
              color: badgeColor === "teal" ? "var(--teal-deep)" : "var(--ouro)",
            }}>{badge}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — QUEM SOMOS
// ═══════════════════════════════════════════════════════════
const QuemSomos = () => (
  <section style={{ background: "var(--teal-deep)", padding: "64px 24px" }} id="quem-somos">
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div className="reveal-item" style={{ borderRadius: 10, overflow: "hidden", marginBottom: 28 }}>
        <FotoSlot src={FOTOS.equipe} alt="Equipe Salt Receptivo" height={260} label="[ SLOT_FOTO_09 — equipe Salt Receptivo em campo ou Rudson nos bastidores — 800×480px ]" />
      </div>

      <div className="reveal-item">
        <Eyebrow style={{ color: "var(--agua)" }}>Quem fez esse roteiro</Eyebrow>
        <SepLinha />
        <h2 style={{ fontFamily: "'Lora', serif", fontSize: "clamp(24px, 6vw, 32px)", fontWeight: 700, lineHeight: 1.15, color: "#fff", marginBottom: 16 }}>
          12 anos vivendo<br /><em style={{ fontStyle: "italic", color: "var(--agua)" }}>Alagoas</em>
        </h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,.58)", lineHeight: 1.8, marginBottom: 16 }}>
          Por trás do roteiro estão o <strong style={{ color: "rgba(255,255,255,.85)" }}>@oquefazermaceio</strong> — maior projeto de turismo alagoano do Instagram, com 12 anos de autoridade e 251 mil seguidores — e a <strong style={{ color: "rgba(255,255,255,.85)" }}>Salt Receptivo</strong>, agência com mais de 620 avaliações 5 estrelas no TripAdvisor.
        </p>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,.58)", lineHeight: 1.8, marginBottom: 16 }}>
          Desenvolvido por <strong style={{ color: "rgba(255,255,255,.85)" }}>Rudson e Anna</strong> — alagoanos que exploram e vivem o estado de Alagoas. Duas pessoas que conhecem cada maré, cada destino e cada imprevisto que você pode imaginar.
        </p>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,.42)", lineHeight: 1.8 }}>
          Não é uma lista de lugares da internet. É a curadoria de quem está no estado todos os dias — e leva isso a sério.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 28 }}>
          {[
            { val: "12+", label: "Anos de mercado\nem Alagoas" },
            { val: "620+", label: "Avaliações 5★\nTripAdvisor" },
            { val: "251K", label: "Seguidores no\nInstagram" },
            { val: "5.0", label: "Nota Google\nBusiness" },
          ].map(({ val, label }) => (
            <div key={val} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 8, padding: 16, textAlign: "center" }}>
              <div style={{ fontFamily: "'Lora', serif", fontSize: 28, fontWeight: 700, color: "var(--agua)", lineHeight: 1, marginBottom: 5 }}>{val}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.4)", lineHeight: 1.5, whiteSpace: "pre-line" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — FAQ
// ═══════════════════════════════════════════════════════════
const FAQ = () => {
  const [open, setOpen] = useState(null);
  const items = [
    { p: "Como vou receber o roteiro?", r: "Imediatamente após a confirmação do pagamento você recebe o link de download por e-mail. O roteiro é um PDF que pode ser salvo no celular, tablet ou impresso. Recomendamos salvar offline antes de viajar." },
    { p: "Quando recebo o bônus e o grupo VIP?", r: "O PDF bônus e o link do Grupo VIP no WhatsApp são liberados automaticamente no 8º dia após a compra — quando você já está com o roteiro em mãos e começa a planejar os detalhes." },
    { p: "O Roteiro Kids serve para qualquer idade de criança?", r: "Sim. O roteiro traz orientações para diferentes faixas etárias — de bebês a adolescentes. Cada destino tem avaliação de segurança, estrutura e o que esperar para cada idade." },
    { p: "O roteiro funciona para qualquer época do ano?", r: "Sim. O roteiro inclui instruções de como consultar a tábua de marés para o seu período específico. O guia te ensina a usar as condições a seu favor, independentemente da época." },
    { p: "Posso adaptar para menos dias de viagem?", r: "Sim. Cada dia é uma ficha independente. Se você tiver 4 ou 5 dias, priorize os destinos de mais interesse. O guia de transporte e o checklist de maré valem para qualquer duração." },
    { p: "E se eu não gostar?", r: "Você tem 7 dias de garantia incondicional pela Hotmart. Basta solicitar o reembolso dentro do prazo — o valor é devolvido integralmente, sem perguntas e sem burocracia." },
  ];

  return (
    <section style={{ background: "var(--areia)", padding: "64px 24px" }} id="faq">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <Eyebrow className="reveal-item">Dúvidas</Eyebrow>
        <h2 className="reveal-item" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(24px, 6vw, 32px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 32, color: "var(--text)" }}>
          Perguntas antes<br /><em style={{ fontStyle: "italic", color: "var(--coral)" }}>de comprar.</em>
        </h2>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {items.map(({ p, r }, i) => (
            <div key={i} style={{ borderBottom: "1px solid var(--areia-d)" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%", textAlign: "left", fontSize: 14, fontWeight: 500,
                  color: "var(--text)", padding: "18px 0",
                  display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                  cursor: "pointer", lineHeight: 1.4, background: "none", border: "none",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {p}
                <span style={{ color: "var(--teal)", flexShrink: 0, fontSize: 18, transform: open === i ? "rotate(180deg)" : "none", transition: "transform .22s" }}>⌄</span>
              </button>
              <div style={{ maxHeight: open === i ? 300 : 0, overflow: "hidden", transition: "max-height .32s ease, padding-bottom .32s" }}>
                <p style={{ fontSize: 14, color: "var(--text-s)", lineHeight: 1.75, paddingBottom: 18 }}>{r}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════
//  SEÇÃO — CTA FINAL
// ═══════════════════════════════════════════════════════════
const CTAFinal = () => (
  <section style={{ background: "var(--teal-deep)", padding: "80px 24px", textAlign: "center", position: "relative", overflow: "hidden" }} id="comprar">
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 50%,rgba(109,224,204,.06) 0%,transparent 70%)", pointerEvents: "none" }} />
    <div style={{ position: "relative", zIndex: 1, maxWidth: 560, margin: "0 auto" }}>
      <h2 className="reveal-item" style={{ fontFamily: "'Lora', serif", fontSize: "clamp(28px, 7vw, 44px)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 12 }}>
        Alagoas é <em style={{ fontStyle: "italic", color: "var(--agua)" }}>inesquecível.</em><br />Com o roteiro certo.
      </h2>
      <p className="reveal-item" style={{ fontSize: 15, color: "rgba(255,255,255,.45)", marginBottom: 40, lineHeight: 1.6 }}>
        Chega sem improviso. Vai embora sem arrependimento.
      </p>

      <div className="reveal-item" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Btn href={CONFIG.linkProduto1} variant="teal" full size="xl">
          Roteiro 7 Dias — R$97 <span style={{ fontSize: 12, opacity: .65, marginLeft: 4 }}>(de R$127)</span>
        </Btn>
        <Btn href={CONFIG.linkProduto2} variant="ouro" full size="xl">
          Roteiro Kids — R$97 <span style={{ fontSize: 12, opacity: .65, marginLeft: 4 }}>(de R$127)</span>
        </Btn>
      </div>

      <div className="reveal-item" style={{
        display: "flex", gap: 10, alignItems: "flex-start",
        background: "rgba(109,224,204,.07)", border: "1px solid rgba(109,224,204,.18)",
        borderRadius: 8, padding: "14px 16px", marginTop: 20,
      }}>
        <span style={{ fontSize: 20, flexShrink: 0, lineHeight: 1.3 }}>🛡️</span>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.55)", lineHeight: 1.6, textAlign: "left" }}>
          <strong style={{ color: "rgba(255,255,255,.8)" }}>Garantia incondicional de 7 dias.</strong> Não gostou, devolvemos 100% do valor — sem perguntas.
        </p>
      </div>
    </div>
  </section>
);

// ═══════════════════════════════════════════════════════════
//  FOOTER
// ═══════════════════════════════════════════════════════════
const Footer = () => (
  <footer style={{ background: "#071a18", padding: "32px 24px", textAlign: "center" }}>
    <div style={{ fontFamily: "'Lora', serif", fontSize: 18, fontWeight: 700, fontStyle: "italic", color: "var(--agua)", marginBottom: 12 }}>@oquefazermaceio</div>
    <div style={{ fontSize: 13, color: "rgba(255,255,255,.4)", lineHeight: 1.8 }}>
      Suporte: <a href={`https://wa.me/${CONFIG.whatsapp}`} style={{ color: "rgba(255,255,255,.55)" }}>82 99102-5816</a><br />
      <a href={`mailto:${CONFIG.email}`} style={{ color: "rgba(255,255,255,.55)" }}>{CONFIG.email}</a>
    </div>
    <p style={{ fontSize: 11, color: "rgba(255,255,255,.2)", marginTop: 16 }}>
      © 2026 O Que Fazer Maceió / Salt Receptivo · Todos os direitos reservados
    </p>
  </footer>
);

// ═══════════════════════════════════════════════════════════
//  STICKY BAR
// ═══════════════════════════════════════════════════════════
const StickyBar = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      background: "rgba(7,26,24,.97)", backdropFilter: "blur(16px)",
      borderTop: "1px solid rgba(255,255,255,.08)",
      padding: "12px 20px",
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10,
      zIndex: 200,
      transform: visible ? "none" : "translateY(100%)",
      transition: "transform .3s ease",
    }}>
      <div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,.35)", marginBottom: 2 }}>Promoção de lançamento</div>
        <div style={{ fontFamily: "'Lora', serif", fontSize: 18, fontWeight: 700, color: "var(--agua)", lineHeight: 1 }}>R$97 <span style={{ fontSize: 12, color: "rgba(255,255,255,.3)", textDecoration: "line-through", fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>R$127</span></div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <Btn href={CONFIG.linkProduto1} variant="teal" size="sm">7 Dias</Btn>
        <Btn href={CONFIG.linkProduto2} variant="ouro" size="sm">Kids</Btn>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
//  FLOATING COUPON
// ═══════════════════════════════════════════════════════════
const FloatingCoupon = () => {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        style={{
          position: "fixed",
          bottom: "90px",
          right: "20px",
          background: "var(--ouro)",
          color: "#fff",
          border: "none",
          borderRadius: "100px",
          padding: "10px 18px",
          boxShadow: "0 4px 20px rgba(184,134,42,0.4)",
          zIndex: 250,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          cursor: "pointer",
          animation: "fadeUp .6s cubic-bezier(0.16, 1, 0.3, 1) both, pulseGold 2s infinite",
          transition: "transform 0.2s",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: "14px"
        }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <span style={{ fontSize: "28px", animation: "jiggleIcon 1.2s infinite", display: "inline-block" }}>🎁</span>
        <span>Desconto para você</span>
      </button>
    );
  }

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(0,0,0,0.6)",
      backdropFilter: "blur(4px)",
      animation: "fadeIn 0.3s ease both"
    }}>
      <div style={{
        background: "linear-gradient(135deg, var(--teal-deep) 0%, var(--teal) 100%)",
        border: "1px solid rgba(109,224,204,.3)",
        borderRadius: "16px",
        padding: "36px 32px",
        boxShadow: "0 12px 40px rgba(0,0,0,.25)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        maxWidth: "420px",
        width: "90%",
        textAlign: "center",
        position: "relative",
        animation: "fadeUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) both"
      }}>
        <button 
          onClick={() => setExpanded(false)}
          style={{
            position: "absolute", top: "16px", right: "20px",
            background: "none", border: "none", color: "rgba(255,255,255,.5)",
            fontSize: "28px", cursor: "pointer", transition: "color .2s",
            lineHeight: 1
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#fff"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.5)"}
          title="Minimizar"
        >
          ×
        </button>
        <div style={{ fontSize: "48px", lineHeight: 1, filter: "drop-shadow(0 4px 8px rgba(0,0,0,.3))", marginBottom: "8px" }}>🎟️</div>
        <div>
          <p style={{ fontSize: "12px", color: "var(--agua)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: "12px" }}>
            Cupom Especial Ilimitado
          </p>
          <p style={{ fontSize: "16px", color: "#fff", lineHeight: 1.5, fontFamily: "'DM Sans', sans-serif" }}>
            Utilize o código <strong style={{ color: "var(--ouro-lt)", background: "rgba(255,255,255,.15)", padding: "4px 8px", borderRadius: "6px", margin: "0 4px", fontSize: "18px" }}>ALAGOAS15</strong> no momento do pagamento e ganhe 15% de desconto em qualquer roteiro!
          </p>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
//  APP PRINCIPAL
// ═══════════════════════════════════════════════════════════
export default function ManualAlagoas() {
  useReveal();

  return (
    <>
      <GlobalStyles />
      <Hero />
      <Problema />
      <Produtos />
      <Wave fill="var(--teal-deep)" fromFill="var(--branco)" />
      <Destinos />
      <WaveInv fill="var(--areia)" fromFill="var(--teal-deep)" />
      <Bonus />
      <Depoimentos />
      <Wave fill="var(--teal-deep)" fromFill="var(--branco)" />
      <QuemSomos />
      <WaveInv fill="var(--areia)" fromFill="var(--teal-deep)" />
      <FAQ />
      <CTAFinal />
      <Footer />
      <StickyBar />
      <FloatingCoupon />
    </>
  );
}
