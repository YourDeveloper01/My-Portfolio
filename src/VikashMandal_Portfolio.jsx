import { useState, useEffect, useRef } from "react";

const getStyle = (dark) => `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@300;400;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        ${dark ? "#020617" : "#f0f4ff"};
    --bg2:       ${dark ? "#0f172a" : "#e2e9f8"};
    --cyan:      ${dark ? "#00f5ff" : "#0077ff"};
    --purple:    ${dark ? "#bf00ff" : "#7c3aed"};
    --green:     ${dark ? "#39ff14" : "#16a34a"};
    --white:     ${dark ? "#f8fafc" : "#0f172a"};
    --muted:     ${dark ? "#94a3b8" : "#475569"};
    --border:    ${dark ? "rgba(0,245,255,0.18)" : "rgba(0,119,255,0.2)"};
    --card-bg:   ${dark ? "rgba(15,23,42,0.55)" : "rgba(255,255,255,0.7)"};
    --glow:      ${dark ? "0 0 15px rgba(0,245,255,0.4)" : "0 0 15px rgba(0,119,255,0.3)"};
    --nav-bg:    ${dark ? "rgba(2,6,23,0.85)" : "rgba(240,244,255,0.9)"};
    --particle:  ${dark ? "0,245,255" : "0,119,255"};
  }

  html { scroll-behavior: smooth; }
  body {
    background-color: var(--bg);
    color: var(--white);
    font-family: 'Rajdhani', sans-serif;
    overflow-x: hidden;
    cursor: none;
    transition: background-color 0.4s, color 0.4s;
  }

  #bg-canvas { position: fixed; inset: 0; z-index: 0; pointer-events: none; }

  body::before {
    content: '';
    position: fixed; inset: 0;
    background-image:
      linear-gradient(rgba(var(--particle),0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(var(--particle),0.04) 1px, transparent 1px);
    background-size: 55px 55px;
    z-index: 1; pointer-events: none;
  }
  body::after {
    content: '';
    position: fixed; inset: 0;
    background: radial-gradient(ellipse at center, transparent 40%, ${dark ? "rgba(2,6,23,0.8)" : "rgba(240,244,255,0.6)"} 100%);
    z-index: 2; pointer-events: none;
  }

  nav, section, footer, .mobile-menu { position: relative; z-index: 10; }

  /* CURSOR */
  .cursor {
    position: fixed; width: 10px; height: 10px;
    background: var(--cyan); border-radius: 50%;
    pointer-events: none; z-index: 9999;
    transform: translate(-50%,-50%);
    box-shadow: var(--glow);
  }
  .cursor-follower {
    position: fixed; width: 30px; height: 30px;
    border: 1px solid var(--cyan); border-radius: 50%;
    pointer-events: none; z-index: 9998;
    transform: translate(-50%,-50%);
    transition: left 0.09s ease-out, top 0.09s ease-out;
    opacity: 0.6;
  }
  @media (max-width: 768px) { .cursor, .cursor-follower { display: none; } body { cursor: auto; } }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0;
    padding: 14px 50px;
    display: flex; justify-content: space-between; align-items: center;
    background: var(--nav-bg);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    z-index: 1000;
  }
  .logo {
    font-family: 'Orbitron', sans-serif;
    color: var(--cyan); font-weight: 900; font-size: 1.25rem;
    letter-spacing: 3px; text-shadow: var(--glow);
  }
  .nav-right { display: flex; align-items: center; gap: 24px; }
  .nav-links { display: flex; gap: 26px; list-style: none; }
  .nav-links a {
    text-decoration: none; color: var(--muted);
    font-family: 'Share Tech Mono', monospace; font-size: 0.78rem;
    transition: 0.3s; text-transform: uppercase; letter-spacing: 2px;
  }
  .nav-links a:hover { color: var(--cyan); text-shadow: var(--glow); }

  /* THEME TOGGLE */
  .theme-toggle {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 5px 10px;
    display: flex; align-items: center; gap: 6px;
    cursor: pointer; transition: 0.3s;
    font-size: 14px;
    color: var(--muted);
    white-space: nowrap;
  }
  .theme-toggle:hover { border-color: var(--cyan); color: var(--cyan); }
  .toggle-track {
    width: 34px; height: 18px;
    background: ${dark ? "rgba(0,245,255,0.2)" : "rgba(0,119,255,0.15)"};
    border: 1px solid var(--border);
    border-radius: 9px;
    position: relative; transition: 0.3s;
  }
  .toggle-thumb {
    position: absolute; top: 2px;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: var(--cyan);
    transition: left 0.3s;
    left: ${dark ? "18px" : "2px"};
    box-shadow: var(--glow);
  }

  /* HAMBURGER */
  .hamburger {
    display: none; flex-direction: column; gap: 5px;
    cursor: pointer; background: none; border: none; padding: 4px;
  }
  .hamburger span {
    display: block; width: 24px; height: 2px;
    background: var(--cyan); border-radius: 2px; transition: 0.3s;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    display: none; position: fixed;
    top: 56px; left: 0; right: 0;
    background: var(--nav-bg);
    border-bottom: 1px solid var(--border);
    padding: 14px 20px; z-index: 999; flex-direction: column;
  }
  .mobile-menu.open { display: flex; }
  .mobile-menu a {
    text-decoration: none; color: var(--muted);
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.9rem; text-transform: uppercase; letter-spacing: 2px;
    padding: 12px 10px;
    border-bottom: 1px solid var(--border); transition: 0.3s;
  }
  .mobile-menu a:last-child { border-bottom: none; }
  .mobile-menu a:hover { color: var(--cyan); padding-left: 20px; }
  .mobile-theme { padding: 12px 10px; }

  /* SECTIONS */
  section { padding: 80px 8% 60px; display: flex; flex-direction: column; justify-content: center; }

  /* HERO */
  .hero {
    min-height: 100vh; position: relative;
    text-align: center; align-items: center;
    padding: 0 5%; overflow: hidden;
  }
  .hero-glow-left {
    position: absolute; width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(var(--particle),0.12) 0%, transparent 70%);
    top: 20%; left: -100px; pointer-events: none;
    animation: floatGlow 6s ease-in-out infinite;
  }
  .hero-glow-right {
    position: absolute; width: 350px; height: 350px; border-radius: 50%;
    background: radial-gradient(circle, rgba(191,0,255,0.1) 0%, transparent 70%);
    bottom: 15%; right: -80px; pointer-events: none;
    animation: floatGlow 8s ease-in-out infinite reverse;
  }
  @keyframes floatGlow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-28px)} }

  .hero-content { position: relative; z-index: 2; }
  .hero-tag {
    font-family: 'Share Tech Mono', monospace; font-size: 0.72rem;
    color: var(--green); letter-spacing: 4px;
    text-shadow: 0 0 10px var(--green); margin-bottom: 14px; display: block;
  }
  .hero h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(2.4rem, 7vw, 5.5rem);
    margin-bottom: 12px; line-height: 1.1;
    background: linear-gradient(135deg, var(--cyan) 0%, ${dark ? "#fff" : "#7c3aed"} 50%, var(--purple) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    letter-spacing: 3px;
  }
  .hero-sub {
    font-size: clamp(0.7rem, 2vw, 1rem); letter-spacing: clamp(3px,1.5vw,7px);
    color: var(--muted); font-family: 'Share Tech Mono', monospace; margin-bottom: 30px;
  }
  .hero-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  /* DIVIDER */
  .section-divider {
    width: 100%; height: 5px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    opacity: 0.25; position: relative; z-index: 10;
  }

  /* GLASS CARD */
  .glass-card {
    background: var(--card-bg);
    border: 1px solid var(--border); border-radius: 12px; padding: 26px;
    backdrop-filter: blur(14px);
    box-shadow: ${dark ? "0 4px 24px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.08)"};
    transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
    position: relative; overflow: hidden;
  }
  .glass-card::before {
    content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 2px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .glass-card:hover::before { opacity: 1; }
  .glass-card:hover {
    border-color: rgba(var(--particle),0.4); transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(var(--particle),0.12);
  }

  /* SEC TITLE */
  .sec-num {
    font-family: 'Share Tech Mono', monospace; font-size: 0.7rem;
    color: var(--muted); letter-spacing: 2px; margin-bottom: 6px; display: block;
  }
  .sec-title {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(1.2rem, 3.5vw, 2rem); color: var(--cyan);
    margin-bottom: 22px; display: flex; align-items: center;
    gap: 14px; letter-spacing: 2px;
  }
  .sec-title::before {
    content: ''; display: block; width: 4px; min-height: 28px;
    background: var(--cyan); border-radius: 2px;
    box-shadow: var(--glow); flex-shrink: 0;
  }

  /* ABOUT */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px; align-items: center;
  }
  .about-left { display: flex; flex-direction: column; gap: 18px; }
  .about-text-card p {
    line-height: 1.85; font-size: 0.98rem;
    color: ${dark ? "rgba(248,250,252,0.72)" : "rgba(15,23,42,0.75)"};
    font-weight: 300; margin-bottom: 12px;
  }
  .about-image-wrap {
    position: relative; display: flex;
    justify-content: center; align-items: center;
  }
  .about-image-wrap::before {
    content: '';
    position: absolute; inset: -2px;
    border-radius: 16px;
    background: linear-gradient(135deg, var(--cyan), var(--purple));
    z-index: 0; opacity: 0.5;
    animation: borderPulse 3s ease-in-out infinite;
  }
  @keyframes borderPulse { 0%,100%{opacity:0.4} 50%{opacity:0.8} }
  .about-image-inner {
    position: relative; z-index: 1;
    border-radius: 14px; overflow: hidden;
    background: ${dark ? "rgba(15,23,42,0.8)" : "rgba(255,255,255,0.9)"};
    width: 100%;
  }
  .about-image-inner img {
    width: 100%; display: block;
    border-radius: 10px;
    filter: ${dark ? "none" : "brightness(0.95) saturate(1.1)"};
    transition: transform 0.4s;
  }
  .about-image-wrap:hover .about-image-inner img { transform: scale(1.03); }
  .about-corner {
    position: absolute; width: 15px; height: 15px;
    border-color: var(--cyan); border-style: solid; z-index: 2;
  }
  .about-corner.tl { top: 6px; left: 6px; border-width: 2px 0 0 2px; border-radius: 3px 0 0 0; }
  .about-corner.tr { top: 6px; right: 6px; border-width: 2px 2px 0 0; border-radius: 0 3px 0 0; }
  .about-corner.bl { bottom: 6px; left: 6px; border-width: 0 0 2px 2px; border-radius: 0 0 0 3px; }
  .about-corner.br { bottom: 6px; right: 6px; border-width: 0 2px 2px 0; border-radius: 0 0 3px 0; }

  

  /* SKILLS */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 16px; margin-top: 4px;
  }
  .skill-card-inner h3 {
    font-family: 'Share Tech Mono', monospace; font-size: 0.7rem;
    color: var(--cyan); letter-spacing: 3px; text-transform: uppercase;
    margin-bottom: 12px; text-shadow: var(--glow);
  }
  .tech-tag {
    display: inline-block; padding: 5px 11px;
    background: rgba(var(--particle),0.07);
    border: 1px solid rgba(var(--particle),0.22);
    color: var(--muted);
    font-family: 'Share Tech Mono', monospace; font-size: 0.73rem;
    margin: 3px; border-radius: 3px; transition: all 0.2s;
  }
  .tech-tag:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(var(--particle),0.12); }

  /* PROJECTS */
  .projects-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 18px; margin-top: 4px;
  }
  .project-num {
  font-family: 'Orbitron', monospace;
  font-size: 2.5rem;
  font-weight: 900;
  color: var(--cyan);
  position: absolute;
  top: 10px;
  right: 16px;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  z-index: 0;  /* content ke peeche */
}
  .project-name {
    font-family: 'Orbitron', sans-serif; font-size: 1.05rem; font-weight: 700;
    color: var(--white); letter-spacing: 2px; margin-bottom: 7px;
  }
  .project-desc { font-size: 0.88rem; color: var(--muted); line-height: 1.65; margin-bottom: 14px; font-weight: 300; }
  .project-footer { border-top: 1px solid var(--border); padding-top: 12px; display: flex; align-items: center; gap: 12px; }

  /* BUTTONS */
  .btn {
    display: inline-block; padding: 10px 22px;
    border: 1px solid var(--cyan); color: var(--cyan);
    text-decoration: none; font-family: 'Share Tech Mono', monospace;
    font-size: 0.73rem; letter-spacing: 2px; text-transform: uppercase;
    transition: color 0.3s; background: transparent; cursor: pointer;
    position: relative; overflow: hidden;
  }
  .btn::before {
    content: ''; position: absolute; inset: 0;
    background: var(--cyan); transform: translateX(-101%);
    transition: transform 0.3s ease; z-index: -1;
  }
  .btn:hover { color: var(--bg); }
  .btn:hover::before { transform: translateX(0); }
  .btn-ghost { border-color: var(--muted); color: var(--muted); }
  .btn-ghost::before { background: var(--muted); }
  .btn-ghost:hover { color: var(--bg); }

  /* CONTACT */
  .contact-wrap { max-width: 580px; margin: 4px auto 0; width: 100%; }
  .contact-row {
    display: flex; align-items: center; gap: 14px;
    padding: 14px 0; border-bottom: 1px solid var(--border);
  }
  .contact-row:last-child { border-bottom: none; }
  .contact-icon {
    width: 38px; height: 38px; border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--cyan); font-size: 0.95rem; flex-shrink: 0; border-radius: 4px;
    background: rgba(var(--particle),0.05);
  }
  .contact-label { font-family: 'Share Tech Mono', monospace; font-size: 0.62rem; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; display: block; margin-bottom: 2px; }
  .contact-value { color: var(--white); font-size: 0.88rem; text-decoration: none; transition: color 0.3s; word-break: break-all; }
  .contact-value:hover { color: var(--cyan); }

  /* FOOTER */
  footer { padding: 22px 8%; text-align: center; border-top: 1px solid var(--border); position: relative; z-index: 10; }
  footer p { color: var(--muted); font-family: 'Share Tech Mono', monospace; font-size: clamp(0.58rem, 1.5vw, 0.75rem); letter-spacing: 2px; }

  /* ANIMATIONS */
  @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
  .fade-up { animation: fadeUp 0.7s ease forwards; }
  .fade-up-1 { animation-delay: 0.1s; opacity: 0; }
  .fade-up-2 { animation-delay: 0.25s; opacity: 0; }
  .fade-up-3 { animation-delay: 0.4s; opacity: 0; }
  .fade-up-4 { animation-delay: 0.55s; opacity: 0; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  .blink { animation: blink 1s step-end infinite; }

  /* TABLET */
  @media (max-width: 1024px) {
    nav { padding: 13px 28px; }
    section { padding: 70px 6% 48px; }
    .about-grid { grid-template-columns: 1fr; }
    .about-image-wrap { max-width: 340px; margin: 0 auto; }
    .skills-grid { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
  }

  /* MOBILE */
  @media (max-width: 768px) {
    nav { padding: 11px 16px; }
    .nav-links { display: none; }
    .hamburger { display: flex; }
    .theme-toggle .toggle-label { display: none; }
    section { padding: 68px 5% 42px; }
    .hero { min-height: 100vh; padding: 80px 5% 40px; }
    .about-grid { grid-template-columns: 1fr; gap: 16px; }
    .about-image-wrap { max-width: 280px; margin: 0 auto; }
    .skills-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
  .project-num {
    font-size: 1.5rem; 
    top: 8px;
    right: 12px;
    opacity: 0.4;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
    .glass-card { padding: 16px; }
    .glass-card:hover { transform: none; }
    .hero-glow-left, .hero-glow-right { display: none; }
    .hero-btns { flex-direction: column; align-items: center; }
  }

  /* SMALL */
  @media (max-width: 420px) {
    .logo { font-size: 1rem; }
    section { padding: 64px 4% 34px; }
    .glass-card { padding: 13px; }
    .skills-grid { grid-template-columns: 1fr; }
  }
`;

const projects = [
  {
    num: "01",
    name: "UFIT.AI",
    tech: ["Next.js", "React", "API Integration"],
    desc: "A responsive fitness web app with AI-powered workout and diet suggestions based on user input.",
    link: "https://myfitai.vercel.app/",
  },
  {
    num: "02",
    name: "TIC-TAC-TOE",
    tech: ["JavaScript", "HTML5", "CSS3"],
    desc: "A browser-based game with clean modular JS logic and smooth restart support.",
    link: "https://gamearena-omega.vercel.app/",
  },
];

const skills = [
  { category: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3"] },
  { category: "Backend", items: ["Node.js", "Express.js"] },
  { category: "Language", items: ["JavaScript", "C++"] },
  { category: "Database", items: ["MongoDB", "SQL"] },
  { category: "Tools", items: ["Git", "GitHub", "Vercel", "VS Code"] },
];

const contactItems = [
  { icon: "📞", label: "Phone", value: "8700722019", href: "tel:8700722019" },
  {
    icon: "✉️",
    label: "Email",
    value: "vikasmandal87007@gmail.com",
    href: "mailto:vikasmandal87007@gmail.com",
  },
  { icon: "📍", label: "Location", value: "Noida, Uttar Pradesh", href: null },
  {
    icon: "💼",
    label: "GitHub",
    value: "github.com/YourDeveloper01",
    href: "https://github.com/YourDeveloper01",
  },
  {
    icon: "🔗",
    label: "LinkedIn",
    value: "vikas-mandal-dev5551",
    href: "https://www.linkedin.com/in/vikas-mandal-dev5551/",
  },
];

export default function Portfolio() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [typed, setTyped] = useState("");
  const full = "FRONTEND DEVELOPER";

  // typewriter
  useEffect(() => {
    let i = 0;
    setTyped("");
    const t = setInterval(() => {
      if (i <= full.length) {
        setTyped(full.slice(0, i));
        i++;
      } else clearInterval(t);
    }, 80);
    return () => clearInterval(t);
  }, []);

  // cursor
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
      if (followerRef.current) {
        followerRef.current.style.left = e.clientX + "px";
        followerRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    const color = dark ? "0,245,255" : "0,119,255";
    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.2 + 0.3,
      a: Math.random() * 0.45 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${p.a})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++)
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x,
            dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${color},${0.1 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [dark]);

  return (
    <>
      <style>{getStyle(dark)}</style>
      <canvas ref={canvasRef} id="bg-canvas" />
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />

      {/* NAV */}
      <nav>
        <div className="logo">VM.DEV</div>
        <div className="nav-right">
          <ul className="nav-links">
            {["about", "skills", "projects", "contact"].map((s) => (
              <li key={s}>
                <a href={`#${s}`}>{s}</a>
              </li>
            ))}
          </ul>

          {/* THEME TOGGLE */}
          <button
            className="theme-toggle"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
          >
            <span>{dark ? "☀️" : "🌙"}</span>
            <div className="toggle-track">
              <div className="toggle-thumb" />
            </div>
            <span
              className="toggle-label"
              style={{
                fontSize: "0.7rem",
                fontFamily: "Share Tech Mono,monospace",
                letterSpacing: "1px",
              }}
            >
              {dark ? "LIGHT" : "DARK"}
            </span>
          </button>

          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {["about", "skills", "projects", "contact"].map((s) => (
          <a key={s} href={`#${s}`} onClick={() => setMenuOpen(false)}>
            {s}
          </a>
        ))}
        <div className="mobile-theme">
          <button
            className="theme-toggle"
            onClick={() => setDark((d) => !d)}
            style={{ width: "100%", justifyContent: "center" }}
          >
            <span>{dark ? "☀️ LIGHT MODE" : "🌙 DARK MODE"}</span>
            <div className="toggle-track">
              <div className="toggle-thumb" />
            </div>
          </button>
        </div>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-glow-left" />
        <div className="hero-glow-right" />
        <div className="hero-content">
          <span className="hero-tag fade-up fade-up-1"></span>
          <h1 className="fade-up fade-up-2">
            VIKASH
            <br />
            MANDAL
          </h1>
          <p className="hero-sub fade-up fade-up-3">
            {typed}
            <span className="blink">_</span>
          </p>
          <div className="hero-btns fade-up fade-up-4">
            <a href="#projects" className="btn">
              VIEW PROJECTS
            </a>
            <a href="#contact" className="btn btn-ghost">
              CONTACT ME
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ABOUT */}
      <section id="about">
        <h2 className="sec-title">ABOUT ME</h2>
        <div className="about-grid">
          {/* LEFT — text + info */}
          <div className="about-left">
            <div className="glass-card about-text-card">
              <p>
                I'm an entry-level frontend developer from Noida, Uttar Pradesh,
                currently pursuing a Bachelor of Computer Application at Hierank
                Business School, CCS University.
              </p>
              <p>
                I've built a solid grip on HTML, CSS, JavaScript, React, and
                Next.js — and I take pride in writing code that's readable and
                well-structured.
              </p>
              <p>
                I bring curiosity, attention to detail, and a real eagerness to
                contribute and grow within a team.
              </p>
              <div style={{ marginTop: "14px" }}>
                <span className="tech-tag">BCA Student</span>
                <span className="tech-tag">UI/UX Enthusiast</span>
                <span className="tech-tag">Open to Internships</span>
              </div>
            </div>
          </div>

          {/* RIGHT — robot image */}
          <div className="about-image-wrap">
            <div className="about-corner tl" />
            <div className="about-corner tr" />
            <div className="about-corner bl" />
            <div className="about-corner br" />
            <div className="about-image-inner">
              <img src="/robot.png" alt="Futuristic robot illustration" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* SKILLS */}
      <section id="skills">
        <h2 className="sec-title">TECH STACK</h2>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <div key={i} className="glass-card skill-card-inner">
              <h3>{s.category}</h3>
              <div>
                {s.items.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* PROJECTS */}
      <section id="projects">
        <h2 className="sec-title">RECENT BUILDS</h2>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div
              key={i}
              className="glass-card"
              style={{ position: "relative", zIndex: 2 }}
            >
              <div className="project-num">{p.num}</div>
              <div style={{ marginBottom: "8px" }}>
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="tech-tag"
                    style={{
                      borderColor: "rgba(191,0,255,0.35)",
                      color: "#d580ff",
                      background: "rgba(191,0,255,0.07)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-footer">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ padding: "7px 16px", fontSize: "0.68rem" }}
                >
                  LIVE DEMO
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* CONTACT */}
      <section id="contact">
        <h2 className="sec-title">GET IN TOUCH</h2>
        <div className="contact-wrap">
          <div className="glass-card" style={{ padding: "6px 22px" }}>
            {contactItems.map((c, i) => (
              <div className="contact-row" key={i}>
                <div className="contact-icon">{c.icon}</div>
                <div>
                  <span className="contact-label">{c.label}</span>
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-value"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span className="contact-value">{c.value}</span>
                  )}
                </div>
              </div>
            ))}
            <a
              href="/VIKASH.MANDAL.pdf"
              download="VIKASHMANDAL.pdf"
              className="btn"
              style={{
                borderColor: "var(--black)",
                color: "var(--blue)",
                marginTop: "18px",
                width: "100%",
                justifyContent: "center",
              }}
            >
              DOWNLOAD CV
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2025 // VIKASH MANDAL // ALL_RIGHTS_RESERVED</p>
      </footer>
    </>
  );
}
