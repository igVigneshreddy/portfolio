import {
  BarChart3,
  Cpu,
  Database,
  FileCode2,
  Gamepad2,
  GitBranch,
  Globe,
  Layers,
  LineChart,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
} from "lucide-react";

export default function TechIcon({ name, className = "w-3.5 h-3.5 shrink-0" }) {
  const key = (name || "").toLowerCase();

  // Python
  if (key.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.3 2 7.6 4 7.6 4v2.1h4.4v.7H5.9S3 6.5 3 11s2.5 4.4 2.5 4.4h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.4S16.5 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.6 0 4.3-2 4.3-2v-2.1H12v-.7h6.1s2.9.3 2.9-4.2-2.5-4.4-2.5-4.4H17v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v4.1S7.5 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        />
      </svg>
    );
  }

  // MySQL / SQL
  if (key.includes("mysql")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#00758F" />
        <path fill="#00758F" d="M4.5 5.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z" />
        <path fill="#F29111" d="M4.5 12.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z" />
      </svg>
    );
  }

  // MongoDB
  if (key.includes("mongodb")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#47A248"
          d="M12 2.2c-2.6 3.4-5.2 6.4-5.2 10.6 0 3.7 2.2 6.6 4.7 7.6v1.4h1v-1.4c2.5-1 4.7-3.9 4.7-7.6 0-4.2-2.6-7.2-5.2-10.6z"
        />
        <path fill="#A6E3A1" d="M12 4.4v15.4c1.9-1 3.7-3.4 3.7-6.8 0-3.3-1.7-5.8-3.7-8.6z" opacity="0.65" />
      </svg>
    );
  }

  // Pandas
  if (key.includes("pandas")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="5" y="3" width="2.6" height="6" rx="0.6" fill="#6366F1" />
        <rect x="5" y="11" width="2.6" height="10" rx="0.6" fill="#E70488" />
        <rect x="10.7" y="6" width="2.6" height="15" rx="0.6" fill="#38BDF8" />
        <rect x="16.4" y="3" width="2.6" height="10" rx="0.6" fill="#FFCA00" />
        <rect x="16.4" y="15" width="2.6" height="6" rx="0.6" fill="#6366F1" />
      </svg>
    );
  }

  // NumPy
  if (key.includes("numpy")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <polygon points="12,2 21,7 12,12 3,7" fill="#4DABCF" />
        <polygon points="3,7 12,12 12,22 3,17" fill="#4D77CF" />
        <polygon points="21,7 12,12 12,22 21,17" fill="#2563EB" />
      </svg>
    );
  }

  // Matplotlib
  if (key.includes("matplotlib")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
        <path d="M12 12 L12 3.5 A8.5 8.5 0 0 1 19.5 8 Z" fill="#F97316" />
        <path d="M12 12 L19.5 14 A8.5 8.5 0 0 1 12 20.5 Z" fill="#22C55E" />
        <path d="M12 12 L5 15 A8.5 8.5 0 0 1 8 4.8 Z" fill="#3B82F6" />
      </svg>
    );
  }

  // PySpark
  if (key.includes("pyspark") || key.includes("spark")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#E25A1C"
          d="M12.6 2.2l2.3 6.2 6.5.4-5 4 1.8 6.3-5.6-3.6-5.6 3.6 1.8-6.3-5-4 6.5-.4z"
        />
      </svg>
    );
  }

  // Scikit-Learn
  if (key.includes("scikit")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="9.5" cy="13" r="6" fill="#F89939" fillOpacity="0.9" />
        <circle cx="15.5" cy="10.5" r="5" fill="#3499CD" fillOpacity="0.9" />
      </svg>
    );
  }

  // Power BI / DAX / Power Query
  if (key.includes("power bi") || key.includes("dax") || key.includes("power query")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="4" y="13" width="3.8" height="8" rx="1" fill="#F2C811" />
        <rect x="10.1" y="9" width="3.8" height="12" rx="1" fill="#E8A900" />
        <rect x="16.2" y="4" width="3.8" height="17" rx="1" fill="#D97706" />
      </svg>
    );
  }

  // Unity
  if (key.includes("unity")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
          fill="#E2E8F0"
          d="M19.6 8.3l-1.9-5.1-5.2 1.4L11 7.2 8 7.2 4.2 11l3.8 3.8h3l1.5 2.6 5.2 1.4 1.9-5.1-1.5-2.7 1.5-2.7zM16.4 5.9l1.2 3.3-3.1 1.8-2.3-4 4.2-1.1zm-8.6 5.1l2.8-2.8 2.3 4-2.3 4-2.8-2.8v-2.4zm8.6 7.1l-4.2-1.1 2.3-4 3.1 1.8-1.2 3.3z"
        />
      </svg>
    );
  }

  // Blender
  if (key.includes("blender")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="13.5" cy="14" r="5.5" fill="none" stroke="#F5792A" strokeWidth="2.4" />
        <circle cx="13.5" cy="14" r="2.2" fill="#265787" />
        <path
          stroke="#F5792A"
          strokeWidth="2.2"
          strokeLinecap="round"
          d="M9.5 11.2L4.5 14.5M10.5 9.2L6.5 6.2M13.5 8.5L10.5 4.2"
        />
      </svg>
    );
  }

  // WebGL
  if (key.includes("webgl")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <polygon points="12,3 21,8 21,16 12,21 3,16 3,8" fill="none" stroke="#22D3EE" strokeWidth="1.8" />
        <polygon points="12,7 17,10 12,13 7,10" fill="#990000" stroke="#F87171" strokeWidth="0.9" />
      </svg>
    );
  }

  // C++
  if (key === "c++") {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
        <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="monospace">
          C++
        </text>
      </svg>
    );
  }

  // C#
  if (key === "c#" || key.startsWith("c# ")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#68217A" />
        <text x="12" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="monospace">
          C#
        </text>
      </svg>
    );
  }

  // HTML
  if (key.includes("html")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#E34F26" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
        <path fill="#FFF" d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.7l-.5 5-3.4 1-3.4-1-.2-2.2h2.2l.1 1 1.3.4 1.3-.4.2-1.8H8.1z" />
      </svg>
    );
  }

  // CSS
  if (key.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#1572B6" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
        <path fill="#FFF" d="M7.5 7.5h9l-.3 2.3H10l.2 2h5.7l-.5 5.2-3.4 1-3.4-1-.2-2.2h2.2l.1 1 1.3.4 1.3-.4.2-1.8H8.2z" />
      </svg>
    );
  }

  // Jupyter Notebook
  if (key.includes("jupyter")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="none" stroke="#F37626" strokeWidth="1.8" />
        <circle cx="17.5" cy="5.5" r="1.7" fill="#94A3B8" />
        <circle cx="6.5" cy="18.5" r="1.4" fill="#94A3B8" />
        <circle cx="17" cy="18" r="1.1" fill="#F37626" />
      </svg>
    );
  }

  // Git & GitHub
  if (key.includes("git")) {
    return <GitBranch className={`${className} text-orange-400`} />;
  }

  // VS Code
  if (key.includes("vs code")) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path fill="#007ACC" d="M17.5 2.5L21 4.2v15.6l-3.5 1.7-9.6-7.6-3.7 2.8-1.7-1.1V8.4l1.7-1.1 3.7 2.8 9.6-7.6zm0 4.6L11.2 12l6.3 4.9V7.1z" />
      </svg>
    );
  }

  // Flask
  if (key.includes("flask")) {
    return <Server className={`${className} text-slate-200`} />;
  }

  // Hugging Face / NLP / AI
  if (key.includes("hugging") || key.includes("nlp")) {
    return <Sparkles className={`${className} text-amber-300`} />;
  }

  // SQL / Relational / Database / CRUD / Indexing / Views
  if (
    key.includes("sql") ||
    key.includes("database") ||
    key.includes("crud") ||
    key.includes("index") ||
    key.includes("views")
  ) {
    return <Database className={`${className} text-cyan-300`} />;
  }

  // EDA / Visualization / Data Modeling
  if (key.includes("eda") || key.includes("exploratory") || key.includes("visual")) {
    return <LineChart className={`${className} text-emerald-300`} />;
  }

  if (key.includes("model")) {
    return <Table2 className={`${className} text-blue-300`} />;
  }

  // 3D / Game Mechanics / Lighting / Level
  if (key.includes("game") || key.includes("level") || key.includes("lighting")) {
    return <Gamepad2 className={`${className} text-violet-300`} />;
  }

  if (key.includes("3d")) {
    return <Layers className={`${className} text-cyan-300`} />;
  }

  if (key.includes("script") || key.includes("code")) {
    return <FileCode2 className={`${className} text-cyan-300`} />;
  }

  if (key.includes("web")) {
    return <Globe className={`${className} text-cyan-300`} />;
  }

  if (key.includes("data")) {
    return <BarChart3 className={`${className} text-cyan-300`} />;
  }

  if (key.includes("tool")) {
    return <Wrench className={`${className} text-slate-300`} />;
  }

  if (key.includes("cpu") || key.includes("perf")) {
    return <Cpu className={`${className} text-cyan-300`} />;
  }

  return <Terminal className={`${className} text-cyan-300`} />;
}
