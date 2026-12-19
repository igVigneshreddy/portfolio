import { useEffect, useRef } from "react";

const CODE_COLUMNS = [
  [
    "// PERSONAL MANIFESTO :: KARNA VIGNESH",
    "const motto = 'Build worlds people feel,';",
    "const craft = 'backed by data that makes sense.';",
    "const hobby = 'Exploring new tools & tech';",
    "const favoriteGame = 'Minecraft';",
    "// Building with AI · Learning every day",
  ],
  [
    "# CURRENTLY LEARNING & AUTOMATING",
    "learning = ['n8n', 'ADK', 'Agentic Workflows']",
    "mindset  = 'Build with AI, learn through AI'",
    "while curiosity > 0:",
    "    discover_new_tech()",
    "    level_up_every_day()",
  ],
  [
    "// DREAM PROJECT :: COMPACT AAA",
    "class DreamGame : MonoBehaviour {",
    "  string scope = \"Focused AAA Experience\";",
    "  bool giantEmptyMap = false; // Depth > size",
    "  string fuel = \"AI-Assisted Learning & Craft\";",
    "}",
  ],
  [
    "-- BEHIND THE CURTAIN",
    "SELECT curiosity, automation, immersion",
    "FROM mind WHERE favorite_game = 'Minecraft'",
    "  AND learning IN ('n8n', 'ADK')",
    "  AND why_build = 'Learning fast with AI';",
    "-- Not a pro yet — leveling up every build",
  ],
];

// Authentic Morse code strips encoding Karna's personal vibe & goals
const MORSE_ROWS = [
  "-.- .- .-. -. .-   ...- .. --. -. . ... ....   //   -- .. -. . -.-. .-. .- ..-. -   .-.. --- ...- . .-.",
  "-.-. --- -- .--. .- -.-. -   .- .- .-   --. .- -- .   //   -. ---.. -.   .- -. -..   .- -.. -.-",
  "-... ..- .. .-.. -..   .-- --- .-. .-.. -.. ...   .--. . --- .--. .-.. .   ..-. . . .-..",
];

export default function CyberBackgroundLayer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Smoothly interpolated pointer position
    const target = { x: -999, y: -999, active: false };
    const pointer = { x: -999, y: -999, strength: 0 };

    // Lightweight reactive cyan particles spawned gently on pointer travel
    const particles = [];
    const maxParticles = reduced ? 0 : 28;
    let lastPos = { x: -999, y: -999 };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;

      if (!reduced) {
        const dx = e.clientX - lastPos.x;
        const dy = e.clientY - lastPos.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 18 && particles.length < maxParticles) {
          particles.push({
            x: e.clientX + (Math.random() - 0.5) * 18,
            y: e.clientY + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 0.65 + dx * 0.015,
            vy: (Math.random() - 0.5) * 0.65 + dy * 0.015,
            life: 1,
            size: 1.2 + Math.random() * 1.6,
          });
          lastPos = { x: e.clientX, y: e.clientY };
        }
      }
    };

    const onLeave = () => {
      target.active = false;
    };

    // Draw hidden hexagonal geometric lattice illuminated inside the Electric Cyan cursor radius
    const HEX_R = 34;
    const HEX_DX = HEX_R * 1.5;
    const HEX_DY = HEX_R * Math.sqrt(3);

    const drawHex = (cx, cy, r) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hx = cx + r * Math.cos(angle);
        const hy = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
    };

    let visible = !document.hidden;
    const onVisibility = () => {
      visible = !document.hidden;
    };

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!visible) return;

      ctx.clearRect(0, 0, width, height);

      const targetStrength = target.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.09;

      if (pointer.x < -500 && target.active) {
        pointer.x = target.x;
        pointer.y = target.y;
      } else if (target.active) {
        pointer.x += (target.x - pointer.x) * (reduced ? 0.35 : 0.16);
        pointer.y += (target.y - pointer.y) * (reduced ? 0.35 : 0.16);
      }

      if (pointer.strength > 0.01) {
        const radius = 250;

        // 1. Subtle Electric Cyan mesh gradient aura
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );
        grad.addColorStop(0, `rgba(0, 229, 255, ${(0.11 * pointer.strength).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(34, 211, 238, ${(0.045 * pointer.strength).toFixed(3)})`);
        grad.addColorStop(0.75, `rgba(139, 92, 246, ${(0.02 * pointer.strength).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 229, 255, 0)");

        ctx.fillStyle = grad;
        ctx.fillRect(
          pointer.x - radius,
          pointer.y - radius,
          radius * 2,
          radius * 2
        );

        // 2. Hidden geometric hexagonal + cryptographic node lattice revealed by cursor
        const minCol = Math.floor((pointer.x - radius) / HEX_DX) - 1;
        const maxCol = Math.ceil((pointer.x + radius) / HEX_DX) + 1;
        const minRow = Math.floor((pointer.y - radius) / HEX_DY) - 1;
        const maxRow = Math.ceil((pointer.y + radius) / HEX_DY) + 1;

        for (let col = minCol; col <= maxCol; col++) {
          for (let row = minRow; row <= maxRow; row++) {
            const cx = col * HEX_DX;
            const cy = row * HEX_DY + (col % 2 !== 0 ? HEX_DY / 2 : 0);
            const dist = Math.hypot(cx - pointer.x, cy - pointer.y);
            if (dist < radius) {
              const falloff = Math.pow(1 - dist / radius, 1.85) * pointer.strength;
              drawHex(cx, cy, HEX_R - 1.5);
              ctx.strokeStyle = `rgba(0, 229, 255, ${(falloff * 0.34).toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();

              // Crisp geometric vertex dots inside the inner spotlight
              if (dist < radius * 0.58) {
                ctx.fillStyle = `rgba(103, 232, 249, ${(falloff * 0.55).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(cx, cy, 1.35, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      }

      // 3. Reactive Electric Cyan micro-particles + subtle tether lines
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.022;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(0, 229, 255, ${(p.life * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();

        if (pointer.strength > 0.1) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < 95) {
            ctx.strokeStyle = `rgba(0, 229, 255, ${((1 - d / 95) * p.life * 0.25).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden select-none" aria-hidden="true">
      {/* Scrolling Source Code Columns (behind liquid glass panels) */}
      <div className="absolute inset-0 grid grid-cols-2 lg:grid-cols-4 gap-8 px-6 opacity-[0.055] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,black_25%,transparent_95%)]">
        {CODE_COLUMNS.map((lines, colIdx) => (
          <div
            key={colIdx}
            className={`overflow-hidden h-full ${colIdx >= 2 ? "hidden lg:block" : ""}`}
          >
            <div
              className={
                colIdx % 2 === 0
                  ? "cyber-code-scroll-up space-y-6 font-mono text-[11px] leading-6 text-cyan-300 whitespace-pre"
                  : "cyber-code-scroll-down space-y-6 font-mono text-[11px] leading-6 text-violet-300 whitespace-pre"
              }
            >
              {[0, 1, 2].map((repeat) => (
                <div key={repeat} className="space-y-1.5 pb-10">
                  {lines.map((line, lineIdx) => (
                    <div key={`${repeat}-${lineIdx}`} className="truncate">
                      <span className="text-slate-500 mr-2">
                        {String((repeat * lines.length + lineIdx + 1) % 99).padStart(2, "0")}
                      </span>
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Subtle Cryptographic Morse Code Texture Strips */}
      <div className="absolute inset-x-0 top-[14%] opacity-[0.065] overflow-hidden">
        <div className="cyber-morse-marquee font-mono text-[10px] tracking-[0.42em] text-cyan-300 whitespace-nowrap">
          {MORSE_ROWS[0]} &nbsp;&nbsp; • &nbsp;&nbsp; {MORSE_ROWS[0]}
        </div>
      </div>
      <div className="absolute inset-x-0 top-[54%] opacity-[0.05] overflow-hidden hidden sm:block">
        <div className="cyber-morse-marquee-reverse font-mono text-[10px] tracking-[0.42em] text-violet-300 whitespace-nowrap">
          {MORSE_ROWS[1]} &nbsp;&nbsp; • &nbsp;&nbsp; {MORSE_ROWS[1]}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-[12%] opacity-[0.055] overflow-hidden">
        <div className="cyber-morse-marquee font-mono text-[10px] tracking-[0.42em] text-cyan-200 whitespace-nowrap">
          {MORSE_ROWS[2]} &nbsp;&nbsp; • &nbsp;&nbsp; {MORSE_ROWS[2]}
        </div>
      </div>

      {/* Interactive Electric Cyan Cursor Reveal Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
