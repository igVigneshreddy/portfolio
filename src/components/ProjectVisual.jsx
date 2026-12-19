export default function ProjectVisual({ type, compact = false }) {
  const heightClass = compact ? "h-40" : "h-52 sm:h-56";

  if (type === "er-schema") {
    return (
      <div className={`relative w-full ${heightClass} bg-[#060b18] overflow-hidden select-none`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.14),transparent_55%)]" />
        <svg viewBox="0 0 400 220" className="w-full h-full relative z-10" aria-hidden="true">
          {/* Connector lines */}
          <path d="M128 72 H164 V105 H175" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
          <path d="M250 105 H278 V68 H292" stroke="#60a5fa" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
          <path d="M250 125 H278 V158 H292" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
          <path d="M128 158 H164 V125 H175" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.55" fill="none" />

          {/* STUDENTS table */}
          <g transform="translate(22,36)">
            <rect width="106" height="66" rx="8" fill="#0d162c" stroke="#22d3ee" strokeOpacity="0.55" />
            <rect width="106" height="20" rx="8" fill="#22d3ee" fillOpacity="0.16" />
            <text x="10" y="13.5" fill="#67e8f9" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">STUDENTS</text>
            <text x="10" y="34" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono">PK student_id</text>
            <text x="10" y="46" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">full_name</text>
            <text x="10" y="58" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">dept_code</text>
          </g>

          {/* ATTENDANCE table */}
          <g transform="translate(22,126)">
            <rect width="106" height="60" rx="8" fill="#0d162c" stroke="#34d399" strokeOpacity="0.45" />
            <rect width="106" height="20" rx="8" fill="#34d399" fillOpacity="0.14" />
            <text x="10" y="13.5" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">ATTENDANCE</text>
            <text x="10" y="34" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono">FK student_id</text>
            <text x="10" y="47" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">status · date</text>
          </g>

          {/* ENROLLMENTS hub */}
          <g transform="translate(175,78)">
            <rect width="76" height="72" rx="8" fill="#101b36" stroke="#38bdf8" strokeOpacity="0.7" />
            <rect width="76" height="20" rx="8" fill="#38bdf8" fillOpacity="0.2" />
            <text x="7" y="13.5" fill="#bae6fd" fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">ENROLL</text>
            <text x="7" y="34" fill="#e2e8f0" fontSize="7" fontFamily="JetBrains Mono">PK enroll_id</text>
            <text x="7" y="46" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono">FK student_id</text>
            <text x="7" y="58" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono">FK course_id</text>
          </g>

          {/* COURSES table */}
          <g transform="translate(292,36)">
            <rect width="88" height="62" rx="8" fill="#0d162c" stroke="#60a5fa" strokeOpacity="0.5" />
            <rect width="88" height="20" rx="8" fill="#60a5fa" fillOpacity="0.16" />
            <text x="9" y="13.5" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">COURSES</text>
            <text x="9" y="34" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono">PK course_id</text>
            <text x="9" y="48" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">credits · title</text>
          </g>

          {/* LIBRARY table */}
          <g transform="translate(292,126)">
            <rect width="88" height="60" rx="8" fill="#0d162c" stroke="#a78bfa" strokeOpacity="0.5" />
            <rect width="88" height="20" rx="8" fill="#a78bfa" fillOpacity="0.16" />
            <text x="9" y="13.5" fill="#ddd6fe" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="600">LIBRARY</text>
            <text x="9" y="34" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono">FK student_id</text>
            <text x="9" y="48" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">due · fine_amt</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === "sugarcane-chart") {
    return (
      <div className={`relative w-full ${heightClass} bg-[#060b18] overflow-hidden select-none`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,rgba(16,185,129,0.16),transparent_55%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.14),transparent_55%)]" />
        <svg viewBox="0 0 400 220" className="w-full h-full relative z-10" aria-hidden="true">
          {/* Grid lines */}
          {[44, 82, 120, 158, 184].map((y) => (
            <line key={y} x1="42" y1={y} x2="372" y2={y} stroke="#94a3b8" strokeOpacity="0.14" strokeDasharray="3 4" />
          ))}
          <text x="42" y="26" fill="#67e8f9" fontSize="9" fontFamily="JetBrains Mono">
            EDA · Production &amp; Yield Trend (Matplotlib)
          </text>

          {/* Bars representing regional production */}
          {[
            { x: 64, h: 66, label: "R1" },
            { x: 110, h: 98, label: "R2" },
            { x: 156, h: 82, label: "R3" },
            { x: 202, h: 122, label: "R4" },
            { x: 248, h: 108, label: "R5" },
            { x: 294, h: 134, label: "R6" },
            { x: 340, h: 116, label: "R7" },
          ].map((b) => (
            <g key={b.label}>
              <rect
                x={b.x}
                y={184 - b.h}
                width="24"
                height={b.h}
                rx="4"
                fill="url(#caneBarGrad)"
                fillOpacity="0.82"
              />
              <text x={b.x + 12} y="200" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">
                {b.label}
              </text>
            </g>
          ))}

          {/* Trend curve overlay */}
          <path
            d="M76 132 L122 104 L168 114 L214 78 L260 88 L306 58 L352 72"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [76, 132],
            [122, 104],
            [168, 114],
            [214, 78],
            [260, 88],
            [306, 58],
            [352, 72],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.6" fill="#060b18" stroke="#22d3ee" strokeWidth="2" />
          ))}

          <defs>
            <linearGradient id="caneBarGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (type === "esports-chat") {
    return (
      <div className={`relative w-full ${heightClass} bg-[#060a17] overflow-hidden select-none p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.2),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(34,211,238,0.14),transparent_55%)]" />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-mono text-[10px] text-violet-300 uppercase tracking-wider">
            Zephyr NLP · Esports Advisor
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <div className="relative z-10 space-y-2.5 my-auto py-2">
          <div className="ml-auto max-w-[82%] px-3 py-2 rounded-xl rounded-br-sm bg-cyan-400/15 border border-cyan-400/30 text-[11px] text-cyan-100">
            Best loadout &amp; entry strategy for aggressive mid-round control?
          </div>
          <div className="max-w-[90%] px-3 py-2 rounded-xl rounded-bl-sm bg-slate-900/90 border border-violet-400/30 text-[11px] text-slate-200 space-y-1.5">
            <p className="text-slate-300">
              Recommended: <span className="text-violet-300 font-medium">High-mobility Initiator</span> + controlled burst rifle for mid trades.
            </p>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded bg-violet-400/15 text-[9px] font-mono text-violet-200">Utility Timing</span>
              <span className="px-2 py-0.5 rounded bg-cyan-400/15 text-[9px] font-mono text-cyan-200">Weapon Synergy</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "sonar-world") {
    return (
      <div className={`relative w-full ${heightClass} bg-[#03060f] overflow-hidden select-none`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(34,211,238,0.22),transparent_62%)]" />
        <svg viewBox="0 0 400 220" className="w-full h-full relative z-10" aria-hidden="true">
          {/* Concentric sonar echolocation rings */}
          {[26, 54, 84, 118, 154].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="122"
              r={r}
              fill="none"
              stroke="#22d3ee"
              strokeOpacity={0.55 - i * 0.09}
              strokeWidth={i === 1 ? "1.6" : "1"}
              strokeDasharray={i % 2 === 1 ? "5 5" : undefined}
            />
          ))}
          {/* Perspective horizon wireframe */}
          <line x1="20" y1="122" x2="380" y2="122" stroke="#38bdf8" strokeOpacity="0.2" />
          <line x1="200" y1="22" x2="200" y2="210" stroke="#38bdf8" strokeOpacity="0.2" />
          {/* Detected acoustic echoes */}
          <circle cx="200" cy="122" r="5" fill="#22d3ee" />
          <circle cx="142" cy="88" r="3.5" fill="#a78bfa" />
          <circle cx="272" cy="96" r="4" fill="#38bdf8" />
          <circle cx="246" cy="158" r="3" fill="#22d3ee" />
          <text x="18" y="24" fill="#67e8f9" fontSize="8.5" fontFamily="JetBrains Mono">
            SONAR PULSE · ECHOLOCATION WEBGL
          </text>
          <text x="382" y="204" textAnchor="end" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono">
            UNITY PLAY · LIVE BROWSER BUILD
          </text>
        </svg>
      </div>
    );
  }

  if (type === "fifa-dashboard") {
    return (
      <div className={`relative w-full ${heightClass} bg-[#060b18] overflow-hidden select-none p-4 flex flex-col justify-between`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.18),transparent_55%),radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_55%)]" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[10px] text-cyan-300 uppercase tracking-wider">
            Power BI · FIFA 1930–2022
          </span>
          <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-200 border border-blue-400/25">
            DAX Star Schema
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2 my-2">
          {[
            { k: "Span", v: "1930–22" },
            { k: "Model", v: "Star BI" },
            { k: "Metrics", v: "W/D/L" },
          ].map((tile) => (
            <div key={tile.k} className="p-2 rounded-lg bg-slate-900/80 border border-white/10">
              <div className="text-[9px] font-mono text-slate-400 uppercase">{tile.k}</div>
              <div className="text-xs font-bold text-white mt-0.5">{tile.v}</div>
            </div>
          ))}
        </div>
        <div className="relative z-10 flex items-end gap-2 h-14 pt-1">
          {[48, 72, 62, 92, 78, 86, 65, 96].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-600/40 to-cyan-400/80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  // horror-corridor
  return (
    <div className={`relative w-full ${heightClass} bg-[#04060e] overflow-hidden select-none`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(139,92,246,0.22),transparent_52%)]" />
      <svg viewBox="0 0 400 220" className="w-full h-full relative z-10" aria-hidden="true">
        {/* Perspective corridor frames */}
        {[0, 1, 2, 3, 4].map((i) => {
          const insetX = 24 + i * 34;
          const insetY = 14 + i * 19;
          return (
            <rect
              key={i}
              x={insetX}
              y={insetY}
              width={400 - insetX * 2}
              height={220 - insetY * 2}
              fill="none"
              stroke={i === 4 ? "#a78bfa" : "#64748b"}
              strokeOpacity={0.22 + i * 0.14}
              strokeWidth="1.2"
            />
          );
        })}
        <line x1="24" y1="14" x2="160" y2="90" stroke="#94a3b8" strokeOpacity="0.25" />
        <line x1="376" y1="14" x2="240" y2="90" stroke="#94a3b8" strokeOpacity="0.25" />
        <line x1="24" y1="206" x2="160" y2="130" stroke="#94a3b8" strokeOpacity="0.25" />
        <line x1="376" y1="206" x2="240" y2="130" stroke="#94a3b8" strokeOpacity="0.25" />
        <text x="18" y="24" fill="#c4b5fd" fontSize="8.5" fontFamily="JetBrains Mono">
          BLENDER 3D → UNITY FIRST-PERSON SCENE
        </text>
      </svg>
    </div>
  );
}
