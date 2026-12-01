import { motion } from "motion/react";

/*
 * Animated header illustration for the Department of Anatomy: a skeleton that draws itself in,
 * a beating heart, a glowing brain, a scanning beam and labelled areas of study.
 * Drawn in a 520 x 440 box with the body centred on x = 260.
 */

const CX = 260;
const mirror = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${2 * CX - Number(x)} ${y}`);

// One side of the skeleton (left of the viewer); the other side is mirrored.
const SIDE_BONES = [
  "M258 112 Q235 106 212 116", // clavicle
  "M212 118 L196 192", // humerus
  "M196 194 L186 262", // ulna
  "M201 195 L194 262", // radius
  "M184 266 L178 286 M188 268 L186 290 M192 268 L194 289 M196 266 L201 284", // fingers
  "M240 284 L234 360", // femur
  "M234 368 L232 422", // tibia
  "M241 370 L239 420", // fibula
  "M232 424 L214 432 L238 432", // foot
];
const RIBS = Array.from({ length: 7 }, (_, i) => {
  const y = 124 + i * 12;
  return `M256 ${y} C 230 ${y - 4} 210 ${y + 8} ${220 + i * 1.5} ${y + 22}`;
});
const BONES = [
  ...SIDE_BONES,
  ...SIDE_BONES.map(mirror),
  ...RIBS,
  ...RIBS.map(mirror),
  "M244 88 Q260 106 276 88", // jaw
  "M228 248 C 222 270 240 288 260 284 C 280 288 298 270 292 248 C 280 258 240 258 228 248 Z", // pelvis
];

const JOINTS: [number, number][] = [
  [196, 193], [CX * 2 - 196, 193], [234, 364], [CX * 2 - 234, 364], [212, 117], [CX * 2 - 212, 117], [240, 283], [CX * 2 - 240, 283],
];

const LABELS = [
  { text: "Neuroanatomy", x: 24, y: 40, from: [156, 55], to: [238, 64], tone: "orange" },
  { text: "Histology", x: 366, y: 128, from: [366, 143], to: [304, 150], tone: "blue" },
  { text: "Embryology", x: 366, y: 250, from: [366, 265], to: [292, 262], tone: "orange" },
  { text: "Osteology", x: 24, y: 316, from: [156, 331], to: [237, 330], tone: "blue" },
] as const;

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  x: 30 + ((i * 97) % 460),
  y: 30 + ((i * 61) % 380),
  r: 1.2 + (i % 3) * 0.7,
  d: 3 + (i % 5),
}));

export default function AnatomyIllustration() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#1d3a6e_0%,#0d2346_55%,#081530_100%)]">
      <svg viewBox="0 0 520 440" className="h-full w-full" role="img" aria-label="Animated illustration of the human skeleton with the areas of anatomy studied at AIMS">
        <defs>
          <pattern id="ana-grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0V26" fill="none" stroke="#ffffff" strokeOpacity="0.06" />
          </pattern>
          <radialGradient id="ana-body-glow">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ana-scan" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="85%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="ana-orange" x1="0" x2="1">
            <stop offset="0%" stopColor="#F47B20" />
            <stop offset="100%" stopColor="#D9581A" />
          </linearGradient>
          <linearGradient id="ana-blue" x1="0" x2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>

        <rect width="520" height="440" fill="url(#ana-grid)" />

        {/* Floating particles */}
        {PARTICLES.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.r}
            fill="#93C5FD"
            animate={{ opacity: [0.15, 0.8, 0.15], y: [0, -10, 0] }}
            transition={{ duration: p.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
          />
        ))}

        {/* Rotating orbit rings */}
        <motion.g style={{ transformOrigin: "260px 230px" }} animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
          <circle cx="260" cy="230" r="196" fill="none" stroke="#FDBA74" strokeOpacity="0.35" strokeDasharray="4 10" />
        </motion.g>
        <motion.g style={{ transformOrigin: "260px 230px" }} animate={{ rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
          <circle cx="260" cy="230" r="168" fill="none" stroke="#93C5FD" strokeOpacity="0.25" strokeDasharray="1 7" strokeWidth="2" />
          <circle cx="260" cy="62" r="4" fill="#F59E0B" />
        </motion.g>

        <ellipse cx="260" cy="230" rx="120" ry="200" fill="url(#ana-body-glow)" />

        {/* Brain glow inside the skull */}
        <motion.ellipse
          cx="260" cy="60" rx="20" ry="16" fill="#F472B6"
          animate={{ opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Skeleton: draws itself in */}
        <g fill="none" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <motion.ellipse
            cx="260" cy="68" rx="26" ry="30"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
          {BONES.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.05, ease: "easeInOut" }}
            />
          ))}
        </g>
        <g fill="#F8FAFC">
          <ellipse cx="250" cy="68" rx="5" ry="6" fill="#0d2346" stroke="#F8FAFC" strokeWidth="2" />
          <ellipse cx="270" cy="68" rx="5" ry="6" fill="#0d2346" stroke="#F8FAFC" strokeWidth="2" />
          <rect x="256" y="122" width="8" height="52" rx="3" opacity="0.9" />
          {Array.from({ length: 15 }, (_, i) => (
            <motion.rect
              key={i}
              x="255" y={102 + i * 10} width="10" height="7" rx="2"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
            />
          ))}
          {JOINTS.map(([x, y], i) => (
            <motion.circle
              key={i} cx={x} cy={y} r="4.5" fill="#FDBA74"
              animate={{ scale: [1, 1.35, 1] }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
            />
          ))}
        </g>

        {/* Beating heart */}
        <motion.path
          d="M274 162 C 258 152 256 138 266 136 C 270 135 273 138 274 141 C 275 138 278 135 282 136 C 292 138 290 152 274 162 Z"
          fill="#EF4444"
          style={{ transformBox: "fill-box", transformOrigin: "center", filter: "drop-shadow(0 0 6px rgba(239,68,68,0.8))" }}
          animate={{ scale: [1, 1.22, 1, 1.12, 1] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Scanning beam */}
        <motion.g animate={{ y: [0, 380, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
          <rect x="120" y="0" width="280" height="44" fill="url(#ana-scan)" />
          <rect x="120" y="43" width="280" height="2" fill="#E0F2FE" />
        </motion.g>

        {/* Labelled areas of study */}
        {LABELS.map((l, i) => (
          <motion.g
            key={l.text}
            initial={{ opacity: 0, x: l.x < CX ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.6 + i * 0.35 }}
          >
            <motion.path
              d={`M${l.from[0]} ${l.from[1]} L${l.to[0]} ${l.to[1]}`}
              stroke="#FDBA74" strokeWidth="1.5" strokeDasharray="4 4" fill="none"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              cx={l.to[0]} cy={l.to[1]} r="5" fill="#F59E0B"
              animate={{ r: [4, 9, 4], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.4 }}
            />
            <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}>
              <rect x={l.x} y={l.y} width="132" height="30" rx="15" fill={`url(#ana-${l.tone})`} />
              <text x={l.x + 66} y={l.y + 20} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="Manrope, sans-serif" letterSpacing="0.5">
                {l.text}
              </text>
            </motion.g>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
