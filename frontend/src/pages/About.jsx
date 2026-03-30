// ═══════════════════════════════════════════════════════
//  About.jsx  —  Editorial luxury fashion aesthetic
// ═══════════════════════════════════════════════════════
import React, { useEffect, useRef } from "react";
import Title from "../components/Title";
import { assets } from "../forever-assets/assets/frontend_assets/assets";

const About = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.12 }
    );
    sectionsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500&display=swap');

        .about-wrap { font-family: 'Jost', sans-serif; background: #0e0d0b; color: #f0ece4; overflow-x: hidden; }

        /* ── reveal animation ── */
        .reveal { opacity: 0; transform: translateY(36px); transition: opacity 0.9s cubic-bezier(.22,1,.36,1), transform 0.9s cubic-bezier(.22,1,.36,1); }
        .reveal.revealed { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.22s; }
        .reveal-delay-3 { transition-delay: 0.34s; }

        /* ── hero ── */
        .about-hero { position: relative; min-height: 92vh; display: flex; align-items: flex-end; padding: 0 6vw 8vh; overflow: hidden; }
        .about-hero-bg { position: absolute; inset: 0; background: #0e0d0b; }
        .about-hero-bg::after { content:''; position:absolute; inset:0; background: radial-gradient(ellipse 80% 60% at 70% 40%, rgba(180,148,90,0.12) 0%, transparent 70%); }
        .hero-img-wrap { position: absolute; right: 0; top: 0; width: 52%; height: 100%; overflow: hidden; }
        .hero-img-wrap img { width: 100%; height: 100%; object-fit: cover; opacity: 0.45; filter: sepia(20%) contrast(1.1); }
        .hero-img-wrap::before { content:''; position:absolute; left:0; top:0; width:60%; height:100%; background: linear-gradient(to right, #0e0d0b 0%, transparent 100%); z-index:1; }
        .hero-img-wrap::after { content:''; position:absolute; inset:0; background: linear-gradient(to top, #0e0d0b 0%, transparent 50%); z-index:1; }
        .hero-content { position: relative; z-index: 2; max-width: 600px; }
        .hero-eyebrow { font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; color: #b4945a; margin-bottom: 24px; }
        .hero-title { font-family: 'Playfair Display', serif; font-size: clamp(52px, 7vw, 96px); font-weight: 400; line-height: 1.0; margin: 0 0 32px; color: #f0ece4; }
        .hero-title em { font-style: italic; color: #b4945a; }
        .hero-sub { font-size: 15px; font-weight: 300; line-height: 1.8; color: #9a9589; max-width: 420px; }
        .hero-line { width: 48px; height: 1px; background: #b4945a; margin-bottom: 28px; }

        /* ── marquee ── */
        .marquee-wrap { border-top: 1px solid #2a2820; border-bottom: 1px solid #2a2820; padding: 14px 0; overflow: hidden; background: #0e0d0b; }
        .marquee-track { display: flex; gap: 0; animation: marquee 22s linear infinite; white-space: nowrap; }
        .marquee-track span { font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase; color: #4a4840; padding: 0 40px; }
        .marquee-track span.dot { color: #b4945a; padding: 0; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        /* ── story section ── */
        .story-section { display: grid; grid-template-columns: 1fr 1fr; gap: 0; min-height: 80vh; }
        .story-img-col { position: relative; overflow: hidden; }
        .story-img-col img { width: 100%; height: 100%; object-fit: cover; filter: sepia(15%) contrast(1.05); transition: transform 0.8s ease; }
        .story-img-col:hover img { transform: scale(1.03); }
        .story-img-col::after { content:''; position:absolute; inset:0; background: linear-gradient(135deg, rgba(14,13,11,0.3) 0%, transparent 60%); }
        .story-text-col { padding: 10vw 8vw; display: flex; flex-direction: column; justify-content: center; background: #111009; }
        .section-label { font-size: 10px; letter-spacing: 0.4em; text-transform: uppercase; color: #b4945a; margin-bottom: 20px; }
        .section-title { font-family: 'Playfair Display', serif; font-size: clamp(32px, 3.5vw, 52px); font-weight: 400; line-height: 1.2; margin: 0 0 32px; color: #f0ece4; }
        .section-title em { font-style: italic; color: #b4945a; }
        .story-body { font-size: 14px; font-weight: 300; line-height: 2; color: #7a7568; }
        .story-body p { margin: 0 0 20px; }
        .gold-rule { width: 40px; height: 1px; background: #b4945a; margin: 32px 0; }

        /* ── stat bar ── */
        .stat-bar { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid #2a2820; background: #0e0d0b; }
        .stat-item { padding: 56px 48px; border-right: 1px solid #2a2820; }
        .stat-item:last-child { border-right: none; }
        .stat-num { font-family: 'Playfair Display', serif; font-size: 56px; font-weight: 400; color: #b4945a; line-height: 1; margin-bottom: 12px; }
        .stat-label { font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #4a4840; }

        /* ── pillars section ── */
        .pillars-section { padding: 10vw 6vw; background: #0e0d0b; }
        .pillars-header { display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 72px; }
        .pillars-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: #2a2820; }
        .pillar-card { background: #111009; padding: 52px 40px 48px; position: relative; overflow: hidden; transition: background 0.4s ease; }
        .pillar-card:hover { background: #151310; }
        .pillar-num { font-family: 'Playfair Display', serif; font-size: 80px; font-weight: 400; color: #1e1c18; line-height: 1; position: absolute; top: 20px; right: 24px; transition: color 0.4s; user-select: none; }
        .pillar-card:hover .pillar-num { color: #2a2820; }
        .pillar-icon { width: 40px; height: 1px; background: #b4945a; margin-bottom: 32px; }
        .pillar-title { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 400; color: #f0ece4; margin: 0 0 16px; }
        .pillar-body { font-size: 13px; font-weight: 300; line-height: 1.9; color: #5a5750; }

        /* ── manifesto ── */
        .manifesto { padding: 14vw 6vw; background: #111009; text-align: center; position: relative; overflow: hidden; }
        .manifesto::before { content: '"'; font-family: 'Playfair Display', serif; font-size: 400px; color: #191710; position: absolute; top: -80px; left: 50%; transform: translateX(-50%); line-height: 1; pointer-events: none; }
        .manifesto-quote { font-family: 'Playfair Display', serif; font-size: clamp(22px, 3.5vw, 44px); font-weight: 400; font-style: italic; line-height: 1.5; color: #c8b98a; max-width: 800px; margin: 0 auto 32px; position: relative; z-index: 1; }
        .manifesto-author { font-size: 11px; letter-spacing: 0.4em; text-transform: uppercase; color: #4a4840; position: relative; z-index: 1; }

        @media (max-width: 768px) {
          .story-section { grid-template-columns: 1fr; }
          .story-img-col { min-height: 50vw; }
          .stat-bar { grid-template-columns: 1fr; }
          .stat-item { border-right: none; border-bottom: 1px solid #2a2820; }
          .pillars-grid { grid-template-columns: 1fr; }
          .pillars-header { flex-direction: column; align-items: flex-start; gap: 16px; }
          .hero-img-wrap { width: 100%; opacity: 0.2; }
        }
      `}</style>

      <div className="about-wrap">

        {/* ── HERO ── */}
        <section className="about-hero">
          <div className="about-hero-bg" />
          <div className="hero-img-wrap">
            <img src={assets.about_img} alt="" />
          </div>
          <div className="hero-content">
            <p className="hero-eyebrow reveal" ref={addRef}>Est. 2024 · Fashion House</p>
            <div className="hero-line reveal reveal-delay-1" ref={addRef} />
            <h1 className="hero-title reveal reveal-delay-1" ref={addRef}>
              Dressed<br />in <em>purpose.</em>
            </h1>
            <p className="hero-sub reveal reveal-delay-2" ref={addRef}>
              We believe clothing is a quiet language — one that speaks
              before you do. Every piece we make carries intention.
            </p>
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <span>Quality Craftsmanship</span><span className="dot">·</span>
                <span>Sustainable Fashion</span><span className="dot">·</span>
                <span>Modern Essentials</span><span className="dot">·</span>
                <span>Timeless Design</span><span className="dot">·</span>
                <span>Curated Collections</span><span className="dot">·</span>
                <span>Ethical Sourcing</span><span className="dot">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── STORY ── */}
        <section className="story-section">
          <div className="story-img-col">
            <img src={assets.about_img} alt="Our Story" />
          </div>
          <div className="story-text-col">
            <p className="section-label reveal" ref={addRef}>Our story</p>
            <h2 className="section-title reveal reveal-delay-1" ref={addRef}>
              Born from a belief<br />that <em>style</em> endures.
            </h2>
            <div className="gold-rule reveal reveal-delay-2" ref={addRef} />
            <div className="story-body reveal reveal-delay-2" ref={addRef}>
              <p>
                Forever began with a simple conviction: that great clothing
                should outlast trends. We set out to build a house where
                every garment earns its place — through cut, fabric, and
                quiet confidence.
              </p>
              <p>
                Our collection is built around essentials that carry you
                from morning routines to late evenings without apology.
                We work with makers who share our obsession with detail.
              </p>
              <p>
                The result is a wardrobe that grows with you — never
                demanding attention, always commanding respect.
              </p>
            </div>
          </div>
        </section>

        {/* ── STATS ── */}
        <div className="stat-bar">
          {[
            { num: "12K+", label: "Happy customers" },
            { num: "340+", label: "Curated pieces" },
            { num: "98%", label: "Satisfaction rate" },
          ].map(({ num, label }, i) => (
            <div className={`stat-item reveal reveal-delay-${i + 1}`} key={label} ref={addRef}>
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>

        {/* ── PILLARS ── */}
        <section className="pillars-section">
          <div className="pillars-header">
            <div>
              <p className="section-label reveal" ref={addRef}>Why choose us</p>
              <h2 className="section-title reveal reveal-delay-1" ref={addRef} style={{ marginBottom: 0 }}>
                Three <em>pillars</em><br />of promise.
              </h2>
            </div>
          </div>
          <div className="pillars-grid">
            {[
              { n: "01", title: "Quality Products", body: "Every piece passes through hands that care. We source only materials that age beautifully and hold their character wash after wash." },
              { n: "02", title: "Fast Delivery", body: "Our logistics network moves with precision. Orders dispatched within 24 hours, tracked end-to-end, delivered with care." },
              { n: "03", title: "Customer Support", body: "Real people, real answers. Our team is available around the clock — not to close tickets, but to solve problems and build trust." },
            ].map(({ n, title, body }, i) => (
              <div className={`pillar-card reveal reveal-delay-${i + 1}`} key={n} ref={addRef}>
                <span className="pillar-num">{n}</span>
                <div className="pillar-icon" />
                <h3 className="pillar-title">{title}</h3>
                <p className="pillar-body">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── MANIFESTO ── */}
        <section className="manifesto">
          <p className="manifesto-quote reveal" ref={addRef}>
            "Fashion fades, but style is a decision made once and kept forever."
          </p>
          <p className="manifesto-author reveal reveal-delay-1" ref={addRef}>— The Forever Founders</p>
        </section>

      </div>
    </>
  );
};

export default About;