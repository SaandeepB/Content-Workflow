// The painted-scroll look: one long cloth that winds from the right-hand roller to the left as the story moves on.


export const SCROLL = { cloth: "#f0dfb8", ink: "#2b1a12", madder: "#a8321f", indigo: "#28456b", mustard: "#dba033", green: "#6f7d3a" };
const { cloth, ink, madder, indigo, mustard, green } = SCROLL;

const Lotus: React.FC<{ x: number; y: number; s: number; fill: string }> = ({ x, y, s, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={1.4} strokeLinejoin="round"><path d="M0 14 C-34 12 -36 -10 -34 -16 C-24 -14 -18 -8 -14 -2 C-20 -16 -16 -26 -12 -30 C-6 -24 -2 -16 0 -10 C2 -16 6 -24 12 -30 C16 -26 20 -16 14 -2 C18 -8 24 -14 34 -16 C36 -10 34 12 0 14 Z" fill={fill} /><path d="M0 14 C-10 4 -8 -16 0 -34 C8 -16 10 4 0 14 Z" fill={cloth} /></g>
);

// `at` is how far the cloth has been wound, in pixels.
export const ScrollCloth: React.FC<{ at: number }> = ({ at }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
    <defs>
      <pattern id="weft" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 0)`}><path d="M0 0 H7 M0 0 V7" stroke="#8a6a3a" strokeWidth="1" opacity=".16" /></pattern>
      <pattern id="vine" width="240" height="96" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 34)`}>
        <rect width="240" height="96" fill={madder} /><path d="M0 48 C30 10 90 10 120 48 C150 86 210 86 240 48" fill="none" stroke={mustard} strokeWidth="5" />
        <path d="M30 24 C24 6 44 2 52 14 C46 24 38 26 30 24 Z M92 22 C96 4 116 10 112 24 C104 30 96 28 92 22 Z M150 74 C144 92 164 96 172 82 C166 74 158 72 150 74 Z M212 74 C216 92 236 88 232 72 C224 68 216 70 212 74 Z" fill={green} stroke={ink} strokeWidth="1.4" />
        <Lotus x={60} y={58} s={0.95} fill={cloth} /><g transform="rotate(180 180 38)"><Lotus x={180} y={38} s={0.95} fill={mustard} /></g>
      </pattern>
      <pattern id="frieze" width="270" height="150" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 1560)`}>
        <rect width="270" height="150" fill={indigo} /><path d="M0 118 C45 96 90 96 135 118 C180 140 225 140 270 118" fill="none" stroke={mustard} strokeWidth="5" />
        <Lotus x={68} y={74} s={1.5} fill={madder} />
        <g transform="translate(203 84)" fill={cloth} stroke={ink} strokeWidth="2" strokeLinejoin="round"><path d="M-46 6 C-40 -20 -12 -22 4 -12 C14 -14 18 -26 14 -36 C10 -48 24 -56 34 -48 L52 -42 L34 -38 C38 -18 36 14 8 22 C-16 28 -38 24 -46 6 Z" /><path d="M-34 4 C-22 -8 -6 -8 6 0 C-4 14 -22 16 -34 4 Z" fill={mustard} /><circle cx="27" cy="-43" r="2.6" fill={ink} stroke="none" /></g>
      </pattern>
      <pattern id="teeth" width="60" height="40" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 1710)`}><rect width="60" height="40" fill={cloth} /><path d="M0 0 H60 L30 34 Z" fill={madder} stroke={ink} strokeWidth="2" /></pattern>
      <pattern id="sprig" width="310" height="340" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 270)`}>
        {[[50, 60, 0, madder], [205, 30, 40, indigo], [120, 170, -30, mustard], [265, 200, 15, madder], [40, 280, 60, indigo], [190, 300, -20, green]].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity="0.34"><path d="M0 26 C2 14 0 8 0 0 M0 18 C-10 16 -14 10 -15 4 M0 14 C9 12 12 6 13 1" fill="none" stroke={green} strokeWidth="2.4" strokeLinecap="round" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-8" rx="4.6" ry="7.5" transform={`rotate(${a})`} fill={c as string} />)}<circle r="3.4" fill={cloth} /></g>)}
      </pattern>
      <pattern id="meadow" width="360" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(${-at} 1152)`}>
        <path d="M-2 30 C60 14 120 14 180 30 C240 46 300 46 362 30 V84 H-2 Z" fill={green} /><path d="M-2 30 C60 14 120 14 180 30 C240 46 300 46 362 30" fill="none" stroke={ink} strokeWidth="3" />
        {[24, 96, 150, 228, 300, 338].map((x, i) => <path key={x} d={`M${x - 9} ${62 + (i % 2) * 6} c2 -10 0 -16 -5 -22 M${x} ${62 + (i % 2) * 6} v-24 M${x + 9} ${62 + (i % 2) * 6} c-2 -10 0 -16 5 -22`} fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" opacity=".55" />)}
        {[62, 190, 268].map((x, i) => <g key={x}><circle cx={x} cy={56} r="8" fill={[madder, cloth, mustard][i]} stroke={ink} strokeWidth="1.6" /><circle cx={x} cy={56} r="2.6" fill={ink} /></g>)}
      </pattern>
      <radialGradient id="aged" cx=".5" cy=".45" r=".75"><stop offset=".55" stopColor="#7a4a18" stopOpacity="0" /><stop offset="1" stopColor="#7a4a18" stopOpacity=".4" /></radialGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2014" /><stop offset="1" stopColor="#1d0f09" /></linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#table)" />
    <rect y={26} width={1080} height={1736} fill={cloth} />
    <rect y={262} width={1080} height={970} fill="url(#sprig)" /><rect y={1153} width={1080} height={78} fill="url(#meadow)" />
    <rect y={34} width={1080} height={96} fill="url(#vine)" /><rect y={1560} width={1080} height={150} fill="url(#frieze)" /><rect y={1710} width={1080} height={40} fill="url(#teeth)" />
    <path d="M0 26 H1080 M0 131 H1080 M0 262 H1080 M0 1232 H1080 M0 1559 H1080 M0 1711 H1080 M0 1762 H1080" stroke={ink} strokeWidth={4} /><path d="M0 141 H1080 M0 272 H1080 M0 1242 H1080 M0 1549 H1080" stroke={madder} strokeWidth={3} />
    <rect y={26} width={1080} height={1736} fill="url(#weft)" /><rect y={26} width={1080} height={1736} fill="url(#aged)" />
  </svg>
);

export const Rollers: React.FC<{ at: number }> = ({ at }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
    <defs><linearGradient id="rod" x1="0" x2="1"><stop offset="0" stopColor="#3b1c0e" /><stop offset=".38" stopColor="#c07a3c" /><stop offset=".6" stopColor="#8a4a20" /><stop offset="1" stopColor="#2a130a" /></linearGradient><linearGradient id="curl" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
    {[0, 1].map((side) => (
      <g key={side} transform={side ? "translate(1080 0) scale(-1 1)" : undefined}>
        <rect x={34} y={26} width={44} height={1736} fill="url(#curl)" /><rect x={-14} y={8} width={50} height={1772} rx={12} fill="url(#rod)" stroke="#1d0f09" strokeWidth={3} />
        {Array.from({ length: 3 }, (_, i) => { const a = (((side ? -at : at) / 70 + (i * 2 * Math.PI) / 3) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), d = Math.cos(a); return Math.sin(a) > 0 ? <path key={i} d={`M${11 + d * 22} 40 V1748`} stroke={mustard} strokeWidth={5 * Math.sin(a) + 1} strokeDasharray="0.1 30" strokeLinecap="round" opacity={0.85} /> : null; })}
        <rect x={-14} y={0} width={56} height={44} rx={8} fill={madder} stroke="#1d0f09" strokeWidth={3} /><rect x={-14} y={1744} width={56} height={44} rx={8} fill={madder} stroke="#1d0f09" strokeWidth={3} />
      </g>
    ))}
  </svg>
);

