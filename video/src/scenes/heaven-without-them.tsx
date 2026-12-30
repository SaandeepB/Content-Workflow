// Episode 30 in the painted look, a sequel to episode 7: the same Yudhishthira, his family, Indra and Dharma.
// Duryodhana is drawn here as a figure of light, because he "blazed with effulgence like the sun". Karna is a voice in the dark, so he stays a shadow.
import { interpolate, random } from "remotion";
import { Bank, Beams, Cam, Cloud, Defs, FEET, Fig, GOLD, Grain, INK, Palace, step, Svg, Vision, type Who } from "./painted-parts";
import { held, type P, ramp } from "./parts";

const FAMILY: [Who, number][] = [["bhima", 1.07], ["arjuna", 1.01], ["draupadi", 0.92], ["nakula", 0.98], ["sahadeva", 0.97]];
const LIGHT = "brightness(0) invert(1) sepia(.35) blur(3px) drop-shadow(0 0 26px #ffe9a8)"; // someone made of light
const SHADE = "brightness(0) invert(.17) sepia(1) hue-rotate(185deg) saturate(2.2) drop-shadow(0 0 7px #6f86c8)"; // someone in the dark

const More: React.FC = () => (
  <defs>
    <linearGradient id="h-war" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1330" /><stop offset=".34" stopColor="#7d2b33" /><stop offset=".56" stopColor="#e07a3c" /><stop offset=".7" stopColor="#f3b765" /></linearGradient>
    <linearGradient id="h-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070a1c" /><stop offset=".42" stopColor="#161a3a" /><stop offset=".62" stopColor="#3b2a4c" /><stop offset="1" stopColor="#0c0d20" /></linearGradient>
    <radialGradient id="h-ember"><stop offset="0" stopColor="#d9542a" stopOpacity=".75" /><stop offset="1" stopColor="#d9542a" stopOpacity="0" /></radialGradient>
    <radialGradient id="h-calm"><stop offset="0" stopColor="#ffe7a6" stopOpacity=".95" /><stop offset=".5" stopColor="#f0b45a" stopOpacity=".4" /><stop offset="1" stopColor="#f0b45a" stopOpacity="0" /></radialGradient>
    <linearGradient id="h-skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe6ac" /><stop offset=".6" stopColor="#eab05e" /><stop offset="1" stopColor="#c07f38" /></linearGradient>
    <filter id="h-form" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur in="SourceAlpha" stdDeviation="13" result="b" /><feDiffuseLighting in="b" surfaceScale={11} diffuseConstant={1.25} lightingColor="#fff1d6" result="l"><feDistantLight azimuth={228} elevation={50} /></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1={0.95} k2={0.12} k3={0} k4={0} result="c" /><feTurbulence type="fractalNoise" baseFrequency=".03 .012" numOctaves={3} seed={9} result="n" /><feColorMatrix in="n" values="0 0 0 0 .3  0 0 0 0 .16  0 0 0 0 .1  .9 .4 0 0 -.42" result="m" /><feMerge result="g"><feMergeNode in="c" /><feMergeNode in="m" /></feMerge><feComposite in="g" in2="SourceAlpha" operator="in" /></filter>
    <filter id="h-beast" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b" /><feDiffuseLighting in="b" surfaceScale={6} diffuseConstant={1.25} lightingColor="#ffe3bd" result="l"><feDistantLight azimuth={250} elevation={48} /></feDiffuseLighting><feComposite in="SourceGraphic" in2="l" operator="arithmetic" k1={0.95} k2={0.12} k3={0} k4={0} result="c" /><feTurbulence type="fractalNoise" baseFrequency=".09 .05" numOctaves={3} seed={4} result="n" /><feColorMatrix in="n" values="0 0 0 0 .12  0 0 0 0 .08  0 0 0 0 .12  1.1 .5 0 0 -.5" result="m" /><feMerge result="g"><feMergeNode in="c" /><feMergeNode in="m" /></feMerge><feComposite in="g" in2="SourceAlpha" operator="in" /></filter>
    <filter id="h-haze" x="-40%" y="-10%" width="180%" height="120%"><feGaussianBlur stdDeviation="46" /></filter>
    <linearGradient id="h-robe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d4aa8" /><stop offset="1" stopColor="#4a2166" /></linearGradient>
  </defs>
);
const Sky: React.FC<{ fill: string }> = ({ fill }) => <rect x={-60} y={-60} width={1200} height={2040} fill={`url(#${fill})`} />;

// Duryodhana on his seat, from the front. (0, 0) is his hip; about 1290 high with the seat.
const King: React.FC<{ x: number; y: number; s: number; lit: number; frame: number }> = ({ x, y, s, lit, frame: f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-330} r={900 + 24 * Math.sin(f / 7)} fill="url(#p-glow)" opacity={0.55 + 0.45 * lit} />
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" style={{ filter: lit < 1 ? `brightness(${0.13 + 0.87 * lit})` : undefined }}>
<g filter="url(#h-form)"><path d="M-262 430 V-420 C-262 -560 -120 -600 0 -800 C120 -600 262 -560 262 -420 V430 Z" fill="url(#p-gold)" /><path d="M-214 430 V-400 C-214 -520 -96 -560 0 -712 C96 -560 214 -520 214 -400 V430 Z" fill="#9c3336" />
      {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1)`}><path d="M238 -470 C300 -500 330 -560 306 -610 C300 -570 270 -560 246 -556 Z" fill="#ffe08c" /><circle cx={238} cy={-440} r={30} fill="#ffe08c" /><path d="M176 60 H318 V430 H176 Z" fill="url(#p-gold)" /><circle cx={262} cy={70} r={52} fill="url(#p-gold)" /><circle cx={262} cy={70} r={26} fill="#ffe9a6" strokeWidth={4} /><path d="M200 170 H296 V390 H200 Z" fill="#9c3336" strokeWidth={4} /></g>)}
      <circle cy={-780} r={24} fill="#ffe9a6" />
      </g><path d="M-64 -486 C-118 -450 -96 -370 -146 -318 C-90 -290 90 -290 146 -318 C96 -370 118 -450 64 -486 Z" fill="#2c1a22" />
<g filter="url(#h-form)"><path d="M-118 -20 C-186 10 -212 70 -200 140 C-190 220 -160 300 -150 384 H-26 C-26 310 -14 230 0 170 C14 230 26 310 26 384 H150 C160 300 190 220 200 140 C212 70 186 10 118 -20 Z" fill="url(#h-robe)" />
      <path d="M-150 384 C-164 416 -150 430 -104 430 C-62 430 -30 424 -28 384 Z M150 384 C164 416 150 430 104 430 C62 430 30 424 28 384 Z" fill="url(#h-skin)" />
      <path d="M-152 352 H-27 M152 352 H27 M-176 60 C-120 90 -60 100 -20 60 M176 60 C120 90 60 100 20 60 M-150 170 C-116 210 -80 230 -40 220 M150 170 C116 210 80 230 40 220" fill="none" stroke="#f1c258" strokeWidth={7} />
      <path d="M-42 -20 H42 L58 250 C30 276 -30 276 -58 250 Z" fill="#e7b04a" /><path d="M-24 10 L-32 246 M0 10 V256 M24 10 L32 246" fill="none" strokeWidth={3} />
      </g><g filter="url(#h-form)"><path d="M-40 -412 V-352 C-90 -346 -166 -334 -186 -284 C-182 -216 -142 -180 -120 -118 C-110 -70 -110 -30 -118 0 H118 C110 -30 110 -70 120 -118 C142 -180 182 -216 186 -284 C166 -334 90 -346 40 -352 V-412 Z" fill="url(#h-skin)" />
      <path d="M0 -290 V-60 M-104 -232 C-70 -206 -30 -206 -4 -226 M104 -232 C70 -206 30 -206 4 -226 M-54 -150 H54 M-50 -104 H50" fill="none" strokeWidth={3} opacity={0.5} />
      <path d="M58 -350 C110 -340 160 -330 184 -290 C150 -210 40 -110 -118 -20 L-116 -74 C-20 -130 60 -230 58 -350 Z" fill="url(#h-robe)" /><path d="M184 -290 C150 -210 40 -110 -118 -20" fill="none" stroke="#f1c258" strokeWidth={7} />
      <path d="M-124 -24 H124 V12 H-124 Z" fill="#f1c258" /><circle cy={-6} r={24} fill="#c8372f" />
      </g>{[-1, 1].map((k) => <g key={k} filter="url(#h-form)"><g transform={`scale(${k} 1)`}><path d="M148 -326 C204 -318 222 -260 230 -204 C242 -150 262 -112 252 -74 C246 -40 240 -4 242 26 L188 28 C190 -20 194 -62 188 -92 C178 -140 156 -186 142 -240 Z" fill="url(#h-skin)" /><path d="M150 -246 L228 -222 L232 -186 L160 -206 Z" fill="#f1c258" /><path d="M190 -8 H246 V22 H190 Z" fill="#f1c258" /><path d="M186 24 C178 56 190 76 218 76 C250 76 260 52 246 24 Z" fill="url(#h-skin)" /></g></g>)}
      <path d="M-84 -340 C-70 -262 70 -262 84 -340 C60 -300 -60 -300 -84 -340 Z" fill="#f1c258" /><path d="M-104 -330 C-96 -206 96 -206 104 -330" fill="none" stroke="#f1c258" strokeWidth={11} /><circle cy={-240} r={19} fill="#3f8fc0" />
<g filter="url(#h-form)"><path d="M-62 -500 C-66 -436 -44 -388 0 -374 C44 -388 66 -436 62 -500 Z" fill="url(#h-skin)" />
      <path d="M-46 -470 C-36 -480 -20 -474 -9 -462 M46 -470 C36 -480 20 -474 9 -462" fill="none" strokeWidth={8} /><path d="M-44 -450 Q-27 -464 -11 -448 Q-27 -440 -44 -450 Z M44 -450 Q27 -464 11 -448 Q27 -440 44 -450 Z" fill="#fff7e0" strokeWidth={3} /><circle cx={-27} cy={-451} r={6} fill={INK} stroke="none" /><circle cx={27} cy={-451} r={6} fill={INK} stroke="none" />
      <path d="M-5 -448 C-6 -430 -14 -422 -10 -415 C-4 -411 5 -411 11 -416" fill="none" strokeWidth={3.5} /><path d="M0 -405 C-14 -412 -34 -408 -50 -420 C-46 -396 -20 -390 0 -396 C20 -390 46 -396 50 -420 C34 -408 14 -412 0 -405 Z" fill="#2c1a22" strokeWidth={3} /><path d="M-14 -388 Q0 -383 14 -388" fill="none" strokeWidth={3.5} />
      </g>{[-1, 1].map((k) => <g key={k}><circle cx={k * 70} cy={-428} r={13} fill="#f1c258" strokeWidth={4} /><path d={`M${k * 70} -414 l-9 22 h18 Z`} fill="#c8372f" strokeWidth={3} /></g>)}
<g filter="url(#h-form)"><path d="M-68 -524 C-66 -590 -46 -618 -18 -650 L0 -704 L18 -650 C46 -618 66 -590 68 -524 C40 -540 -40 -540 -68 -524 Z" fill="url(#p-gold)" /><path d="M-74 -492 C-40 -510 40 -510 74 -492 L70 -530 C40 -546 -40 -546 -70 -530 Z" fill="#ffe08c" /><path d="M-40 -544 L0 -632 L40 -544 M-56 -580 C-30 -592 30 -592 56 -580" fill="none" strokeWidth={4} /><circle cy={-522} r={12} fill="#c8372f" strokeWidth={4} /><circle cx={-38} cy={-519} r={7} fill="#3f8fc0" strokeWidth={3} /><circle cx={38} cy={-519} r={7} fill="#3f8fc0" strokeWidth={3} /></g>
    </g>
    <circle cy={-440} r={560} fill="url(#p-glow)" opacity={0.55 * lit} style={{ mixBlendMode: "soft-light" }} /><circle cy={-460} r={330 + 14 * Math.sin(f / 5)} fill="url(#p-glow)" opacity={0.4 * lit} />
  </g>
);

// A smiling sage on a cloud, one palm raised. (0, 0) is between his feet; about 620 high.
const Sage: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame: f }) => (
  <g transform={`translate(${x} ${y + 7 * Math.sin(f / 14)}) scale(${s})`}>
    <circle cy={-330} r={470} fill="url(#p-glow)" />
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-46 -26 C-60 -6 -50 4 -26 4 C-6 4 0 -8 -4 -26 Z M46 -26 C60 -6 50 4 26 4 C6 4 0 -8 4 -26 Z" fill="#c98a55" />
<g filter="url(#h-form)"><path d="M-74 -300 C-100 -200 -96 -90 -88 -22 H88 C96 -90 100 -200 74 -300 Z" fill="#e58a34" /><path d="M-40 -280 C-52 -180 -48 -90 -42 -26 M4 -280 V-26 M44 -280 C54 -180 50 -90 44 -26" fill="none" strokeWidth={3} opacity={0.6} /><path d="M-90 -44 H90" stroke="#fff0c0" strokeWidth={8} fill="none" />
      </g><g filter="url(#h-form)"><path d="M-26 -444 V-420 C-64 -414 -96 -400 -100 -368 C-96 -330 -80 -310 -78 -286 H78 C80 -310 96 -330 100 -368 C96 -400 64 -414 26 -420 V-444 Z" fill="#d89a62" />
      <path d="M34 -418 C70 -410 98 -396 100 -366 C80 -330 10 -286 -80 -262 L-80 -300 C-10 -326 40 -366 34 -418 Z" fill="#f3a548" /><path d="M-82 -296 H82 V-272 H-82 Z" fill="#fff0c0" strokeWidth={4} />
      </g><g filter="url(#h-form)"><path d="M72 -404 C118 -396 128 -340 126 -300 C126 -268 112 -236 96 -214 L68 -232 C84 -262 88 -300 80 -330 Z" fill="#d89a62" /><path d="M66 -232 C52 -212 60 -194 80 -196 C98 -198 104 -212 98 -226 Z" fill="#d89a62" />
      <path d="M-70 -406 C-118 -396 -152 -350 -150 -316 C-148 -300 -128 -296 -118 -308 L-104 -352 L-64 -340 Z" fill="#d89a62" /><path d="M-150 -318 C-156 -370 -150 -410 -140 -434 L-112 -430 C-112 -392 -114 -344 -118 -306 C-128 -296 -146 -300 -150 -318 Z" fill="#d89a62" /><path d="M-144 -430 C-158 -456 -156 -492 -150 -500 C-142 -500 -142 -482 -140 -472 C-140 -492 -138 -512 -130 -512 C-122 -512 -124 -492 -124 -474 C-122 -492 -116 -506 -108 -500 C-104 -492 -108 -472 -108 -462 C-102 -472 -92 -474 -92 -464 C-96 -450 -106 -436 -112 -428 Z" fill="#e8b07a" strokeWidth={4} />
      </g><g filter="url(#h-form)"><path d="M-50 -520 C-54 -468 -40 -440 0 -430 C40 -440 54 -468 50 -520 C46 -560 -46 -560 -50 -520 Z" fill="#d89a62" />
      <path d="M-46 -486 C-52 -430 -30 -372 0 -352 C30 -372 52 -430 46 -486 C36 -466 16 -468 0 -468 C-16 -468 -36 -466 -46 -486 Z" fill="#fbf6ea" /><path d="M-34 -462 C-34 -424 -20 -388 -2 -362 M-20 -446 C-18 -410 -10 -384 0 -360 M-7 -440 C-7 -410 -3 -386 0 -366 M7 -440 C7 -410 3 -386 0 -366 M20 -446 C18 -410 10 -384 0 -360 M34 -462 C34 -424 20 -388 2 -362" fill="none" strokeWidth={2.5} opacity={0.5} /><path d="M-18 -458 Q0 -444 18 -458" fill="#a8523a" strokeWidth={3} />
      <path d="M-34 -506 Q-23 -516 -12 -506 M34 -506 Q23 -516 12 -506" fill="none" strokeWidth={4} /><path d="M-36 -524 Q-24 -532 -12 -524 M36 -524 Q24 -532 12 -524" fill="none" stroke="#fbf6ea" strokeWidth={7} /><path d="M-3 -506 C-4 -492 -10 -486 -6 -481 C-2 -478 4 -478 8 -482" fill="none" strokeWidth={3} />
      <path d="M-54 -512 C-62 -566 -34 -590 0 -590 C34 -590 62 -566 54 -512 C46 -548 26 -556 0 -556 C-26 -556 -46 -548 -54 -512 Z" fill="#fbf6ea" /><path d="M-26 -586 C-40 -624 -18 -646 0 -646 C18 -646 40 -624 26 -586 Z" fill="#fbf6ea" /><path d="M-26 -594 C-10 -586 10 -586 26 -594" stroke="#e58a34" strokeWidth={9} fill="none" />
      </g><path d="M-62 -400 C-40 -330 40 -330 62 -400" fill="none" stroke="#7a3d22" strokeWidth={9} strokeDasharray="1 15" />
    </g>
    <Cloud x={-10} y={30} s={0.95} />
  </g>
);

// What is left of a war: an arrow in the ground, a torn banner, a broken wheel.
const Stuck: React.FC<{ x: number; y: number; h: number; a: number }> = ({ x, y, h, a }) => <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeLinecap="round"><path d={`M0 0 V${-h}`} strokeWidth={h * 0.045} stroke="#2b1a1c" /><path d={`M0 ${-h} l${-h * 0.09} ${-h * 0.1} v${h * 0.2} l${h * 0.09} ${h * 0.1} l${h * 0.09} ${-h * 0.1} v${-h * 0.2} Z`} fill="#c9b89c" strokeWidth={3} /></g>;
const Banner: React.FC<{ x: number; y: number; h: number; a: number; c: string; frame: number }> = ({ x, y, h, a, c, frame: f }) => { const w = 10 * Math.sin(f / 7 + x); return <g transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d={`M-6 0 V${-h} H6 V0 Z`} fill="#4a2c22" /><path d={`M6 ${-h + 8} C70 ${-h - 20 + w} 120 ${-h + 40 - w} 190 ${-h + 14 + w} L150 ${-h + 54} L196 ${-h + 86 - w} L128 ${-h + 96} L150 ${-h + 140 + w} C100 ${-h + 116} 60 ${-h + 146} 6 ${-h + 128} Z`} fill={c} /></g>; };
const Wheel: React.FC<{ x: number; y: number; r: number; a: number }> = ({ x, y, r, a }) => <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={INK}><path d={`M${r * 0.5} ${-r * 0.866} A${r} ${r} 0 1 0 ${r} 0`} strokeWidth={r * 0.24} /><path d={`M${r * 0.5} ${-r * 0.866} A${r} ${r} 0 1 0 ${r} 0`} stroke="#8a5a32" strokeWidth={r * 0.15} />{[0, 60, 120, 180, 240].map((k) => <path key={k} transform={`rotate(${k})`} d={`M0 0 H${r * (k === 60 ? 0.6 : 0.92)}`} stroke="#6b4327" strokeWidth={r * 0.09} />)}<circle r={r * 0.17} fill="#c9913f" strokeWidth={4} /></g>;
const War: React.FC<{ frame: number; move?: number }> = ({ frame: f, move = 0 }) => (
  <g>
    <g fill="#5b2a35" opacity={0.75} filter="url(#p-soft)">{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={120 + 310 * i + 24 * Math.sin(f / 30 + i)} cy={900 - 90 * (i % 2)} rx={230} ry={70} />)}</g>
    <g transform={`translate(${-move * 0.4} 0)`}>{[[60, 300, -9, "#8a3a34"], [330, 240, 7, "#a5762c"], [820, 280, -5, "#7c3b56"], [1080, 330, 9, "#8a3a34"], [1330, 270, -7, "#a5762c"]].map(([x, h, a, c], i) => <Banner key={i} x={Number(x)} y={1130} h={Number(h)} a={Number(a)} c={String(c)} frame={f} />)}</g>
    <path d="M-60 1130 C160 1090 380 1140 600 1110 C800 1090 980 1130 1140 1104 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} />
    <g transform={`translate(${-move} 0)`}><Wheel x={210} y={1160} r={130} a={18} /><Wheel x={1190} y={1170} r={110} a={-60} />{Array.from({ length: 26 }, (_, i) => <Stuck key={i} x={-60 + i * 62 + 30 * random(`sx${i}`)} y={1150 + 130 * random(`sy${i}`)} h={90 + 90 * random(`sh${i}`)} a={-26 + 52 * random(`sa${i}`)} />)}</g>
  </g>
);

// The road below: bare trees with leaves like blades, stones, and embers.
const Thorn: React.FC<{ x: number; y: number; h: number; flip?: boolean; fill?: string; bare?: boolean }> = ({ x, y, h, flip, fill = "#0a0c1e", bare }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * h / 1000} ${h / 1000})`} fill={fill} stroke="#4c4a78" strokeWidth={5} strokeLinejoin="round">
    <path d="M-70 0 C-40 -160 -60 -330 -20 -480 C-40 -600 -140 -640 -210 -760 C-130 -700 -40 -680 0 -600 C10 -720 -30 -840 -10 -1000 C30 -860 50 -760 40 -640 C100 -720 190 -730 260 -840 C230 -700 130 -640 60 -520 C40 -340 50 -160 90 0 Z" />
    {(bare ? [] : [[-208, -756, -50], [-130, -694, -80], [-160, -716, 20], [-10, -996, 0], [-16, -860, -60], [22, -870, 60], [258, -836, 50], [190, -742, 80], [150, -712, 10], [-44, -590, -100], [66, -560, 100]]).map(([a, b, r], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${r})`} d="M0 0 C-24 -44 -18 -110 0 -170 C18 -110 24 -44 0 0 Z" fill="#2b2f58" />)}
    {[-120, -230, -340, -430].map((b, i) => <path key={i} d={`M${i % 2 ? 36 : -44} ${b} l${i % 2 ? 60 : -60} -34 l${i % 2 ? -50 : 50} -6 Z`} />)}
  </g>
);
const Below: React.FC<{ frame: number; move?: number; warm?: number }> = ({ frame: f, move = 0, warm = 1 }) => {
  const wrap = (x: number, w: number) => ((x % w) + w) % w;
  return (
    <g>
      <Sky fill="h-dark" /><ellipse cx={540} cy={1090} rx={760} ry={300} fill="url(#h-ember)" opacity={warm * (0.75 + 0.15 * Math.sin(f / 9))} />
      <g opacity={0.6}>{[0, 1, 2, 3, 4].map((i) => <Thorn key={i} x={wrap(i * 330 - move * 0.35, 1650) - 200} y={1150} h={430 + 90 * (i % 3)} flip={i % 2 === 0} fill="#1a1c3c" />)}</g>
      <path d="M-60 1140 C180 1110 380 1150 580 1130 C800 1108 960 1146 1140 1124 V1980 H-60 Z" fill="#15142e" stroke={INK} strokeWidth={5} />
      <path d="M-60 1206 C260 1180 760 1222 1140 1190 V1312 C760 1338 300 1300 -60 1330 Z" fill="#3a3456" stroke={INK} strokeWidth={4} opacity={0.8} />
      <g fill="#262445" stroke={INK} strokeWidth={4}>{Array.from({ length: 9 }, (_, i) => <path key={i} transform={`translate(${wrap(i * 190 - move, 1710) - 200} ${1196 + 130 * (i % 2)})`} d={`M-50 14 C-46 ${-20 - 14 * (i % 3)} 30 ${-34 - 8 * (i % 3)} 56 14 Z`} />)}</g>
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={wrap(random(`ex${i}`) * 1200 + 26 * Math.sin(f / 20 + i), 1200) - 60} cy={1240 - wrap(random(`ey${i}`) * 900 + f * (1 + 2 * random(`ez${i}`)), 900)} r={2.5 + 3 * random(`er${i}`)} fill="#ff9a4a" opacity={0.75 * warm} />)}
    </g>
  );
};
const Mist: React.FC<{ frame: number; o?: number; y?: number }> = ({ frame: f, o = 0.8, y = 1240 }) => <g fill="#39406f" filter="url(#p-soft)" opacity={o}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={i * 270 + 40 * Math.sin(f / 34 + i * 2)} cy={y + 34 * (i % 2)} rx={260} ry={62} />)}</g>;
// People who only show as shapes in the dark
const Crowd: React.FC<{ frame: number; o: number; calm?: number }> = ({ frame: f, o, calm = 0 }) => <>{([["nakula", 70, 700, 1200], ["bhima", 270, 790, 1214], ["arjuna", 836, 760, 1212], ["draupadi", 1010, 690, 1200]] as [Who, number, number, number][]).map(([w, x, h, y], i) => <Fig key={w} who={w} pose="front" x={x + 5 * Math.sin(f / 11 + i * 2)} y={y} h={h} tilt={(x < 540 ? 1 : -1) * 3 * (1 - calm) + 1.2 * Math.sin(f / 13 + i)} o={o * (0.8 + 0.2 * calm)} tone={SHADE} />)}</>;
// Karna: a black shape against a low sun, his face never seen
const Karna: React.FC<{ frame: number; from: number; to: number }> = ({ frame: f, from, to }) => { const o = ramp(f, from, from + 10); return <><Svg o={o}><circle cx={540} cy={860} r={640} fill="url(#h-calm)" opacity={0.8} /><circle cx={540} cy={860} r={345 + 6 * Math.sin(f / 8)} fill="#f2a650" stroke={INK} strokeWidth={5} /><circle cx={540} cy={860} r={300} fill="#ffcf7a" /></Svg>
  <Fig who="nakula" pose="face1" x={540} y={1540} h={interpolate(f, [from, to], [860, 930], held)} o={o} tone="brightness(0) invert(.05) sepia(1) hue-rotate(195deg) drop-shadow(0 0 5px #ffd78a)" /></>; };
// Someone's face coming out of the dark
const Out: React.FC<{ who: Who; from: number; to: number; frame: number }> = ({ who, from, to, frame: f }) => { const t = ramp(f, from, from + 9); return f < from || f >= to ? null : <Fig who={who} pose="face3" x={540} y={1540} h={interpolate(f, [from, to], [880, 950], held)} o={0.25 + 0.75 * t} tone={`brightness(${0.1 + 0.62 * t}) saturate(.65) drop-shadow(0 0 20px #6f86c8)`} />; };
const Petals: React.FC<{ frame: number; n?: number; o?: number }> = ({ frame: f, n = 40, o = 1 }) => <Svg o={o}>{Array.from({ length: n }, (_, i) => <ellipse key={i} transform={`translate(${(((random(`px${i}`) * 1200 + 30 * Math.sin(f / 18 + i)) % 1200) + 1200) % 1200 - 60} ${((random(`py${i}`) * 1980 + f * (3 + 3 * random(`pz${i}`))) % 1980) - 30}) rotate(${f * 4 + i * 40})`} rx={13} ry={7} fill={i % 3 ? "#fff3d0" : "#f4a35c"} stroke={INK} strokeWidth={1.5} />)}</Svg>;
const Tusker: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#h-beast)" stroke="#120b16" strokeWidth={1.4} strokeLinejoin="round" opacity={o}>
    <path d="M-60 -60 C-68 -50 -68 -36 -65 -28" fill="none" strokeWidth={2.4} /><path d="M-60 -40 C-66 -80 -40 -98 -5 -96 C10 -100 22 -106 36 -104 C56 -102 66 -86 66 -70 C67 -50 70 -36 74 -24 C77 -14 84 -12 88 -18 L93 -15 C90 -2 74 -2 67 -12 C60 -24 58 -38 54 -50 C50 -46 46 -44 40 -43 L40 0 L23 0 L22 -32 C8 -27 -14 -27 -27 -32 L-28 0 L-46 0 L-47 -30 C-54 -32 -58 -36 -60 -40 Z" fill="#5a5064" />
    <path d="M-60 -40 C-54 -32 -50 -30 -47 -30 L-46 0 H-28 L-27 -32 C-14 -27 8 -27 22 -32 L23 0 H40 V-43 C20 -34 -30 -34 -60 -40 Z" fill="#3b3448" stroke="none" />
    <path d="M-40 -95 C-20 -100 0 -98 14 -99 L12 -48 C-6 -42 -26 -42 -42 -48 Z" fill="#a83232" /><path d="M-41 -56 C-26 -50 -6 -50 12 -56 L12 -48 C-6 -42 -26 -42 -42 -48 Z" fill={GOLD} />
    <path d="M30 -94 C12 -94 6 -70 15 -54 C25 -47 39 -61 41 -78 C41 -88 37 -94 30 -94 Z" fill="#6d6178" /><path d="M55 -54 C61 -44 70 -41 80 -46 C71 -47 64 -52 60 -60 Z" fill="#fff3da" /><circle cx={51} cy={-83} r={2} fill="#120b16" stroke="none" /><path d="M62 -46 L70 -48 M64 -36 L72 -38 M67 -26 L75 -28" strokeWidth={1} fill="none" />
  </g>
);

// Frame numbers follow the narration.
export const heavenWithoutThem: ((p: P) => React.ReactNode)[] = [
  // Someone is already sitting in heaven; the light shows who
  ({ frame: f }) => f < 68 ? (
    <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={650} y={960} frame={f * 1.6} o={0.5 + 0.5 * ramp(f, 38, 48)} />
      <King x={650} y={1290 - 6 * ramp(f, 0, 68)} s={0.74 + 0.05 * ramp(f, 0, 68)} lit={ramp(f, 39, 48)} frame={f} />
      {[[930, 1690, 1.5], [420, 1740, 1.6], [720, 1790, 1.8]].map(([x, y, s], i) => <Cloud key={i} x={x + 16 * Math.sin(f / 18 + i * 2)} y={y} s={s} />)}</Svg>
      <Fig who="yudhishthira" pose="back" x={interpolate(f, [0, 38], [150, 215], held)} y={1800 + step(Math.min(f, 38), 0).dy} h={1010} tilt={f < 38 ? step(f, 0).tilt : -2.5 * ramp(f, 40, 46)} tone="brightness(.86)" /><Grain /></>
  ) : (
    <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={540} y={1150} frame={f * 1.6} o={0.9} /></Svg><Fig who="yudhishthira" pose="face2" x={540 + 5 * Math.sin(f * 1.9) * (1 - ramp(f, 72, 90))} y={1680} h={interpolate(f, [68, 74, 108], [880, 980, 1010], held)} /><Bank y={1540} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Grain /></>
  ),
  // The war he blames him for; then the man himself, bright as the sun
  ({ frame: f }) => f < 67 ? (
    <><Svg><Defs /><More /><Sky fill="h-war" /><circle cx={760} cy={820} r={420} fill="url(#p-glow)" opacity={0.6} /><War frame={f} move={f * 1.2} /></Svg><Fig who="yudhishthira" pose="face2" x={430} y={1620} h={interpolate(f, [0, 67], [900, 950], held)} tilt={1.2 * Math.sin(f / 9)} /><Bank y={1430} frame={f} fill="#3a1d28" edge="#a5563c" /><Grain /></>
  ) : f < 138 ? (
    <><Svg><Defs /><More /><Sky fill="h-war" /><circle cx={540} cy={860} r={330} fill="#ffc56b" /><circle cx={540} cy={860} r={620} fill="url(#p-glow)" opacity={0.55} /><g opacity={ramp(f, 67, 86)}><King x={540} y={1130} s={0.72} lit={0} frame={f} /></g><War frame={f} move={90 + (f - 67) * 2.4} /></Svg><Grain /></>
  ) : (
    <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={540} y={860} frame={f * 1.4} o={0.95} /></Svg>
      {[["indra", 130, 560], ["dharma", 950, 560]].map(([w, x, h], i) => <Fig key={i} who={w as Who} pose="turn" flip={i === 1} x={Number(x)} y={1190} h={Number(h)} o={0.75} tone={LIGHT} />)}
      <Svg><King x={540} y={1090} s={interpolate(f, [138, 214], [0.76, 0.92], held)} lit={ramp(f, 138, 146)} frame={f} />{[[120, 1300, 1.5], [960, 1310, 1.6]].map(([x, y, s], i) => <Cloud key={i} x={x + 14 * Math.sin(f / 22 + i)} y={y} s={s} />)}</Svg><Grain /></>
  ),
  // A smiling sage: no enemies here
  ({ frame: f }) => <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={700} y={820} frame={f} o={0.55} /><Palace x={860} y={760} s={0.4} frame={f} /><King x={250} y={860} s={0.3} lit={1} frame={f} /><Cloud x={250} y={1010} s={1.05} /><Sage x={interpolate(f, [0, 22], [900, 700], held)} y={1220} s={1.02} frame={f} /></Svg>
    <Fig who="yudhishthira" pose="back" x={240} y={1560} h={900} tilt={-1 + 0.8 * Math.sin(f / 20)} tone="brightness(.88)" /><Grain /></>,
  // He looks for his family; they are not there, and heaven loses its colour
  ({ frame: f }) => {
    const dull = ramp(f, 92, 122), gone = ramp(f, 62, 92);
    return <div style={{ position: "absolute", inset: 0, filter: dull ? `saturate(${1 - 0.8 * dull}) brightness(${1 - 0.18 * dull})` : undefined }}><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={540} y={800} frame={f} o={0.6 * (1 - dull)} /><Palace x={540} y={840} s={0.72} frame={f} />{[[90, 1270, 1.5], [520, 1300, 1.7], [980, 1270, 1.5]].map(([x, y, s], i) => <Cloud key={i} x={x + 14 * Math.sin(f / 24 + i)} y={y} s={s} />)}</Svg>
      {FAMILY.map(([w, k], i) => <Fig key={w} who={w} pose="front" x={[130, 320, 940, 760, 1030][i]} y={1230 + (i % 2) * 20} h={600 * k} o={0.85 * ramp(f, 8 + i * 6, 20 + i * 6) * (1 - gone)} tone={LIGHT} />)}
      {f < 92 ? <Fig who="yudhishthira" pose={f < 44 ? "front" : "turn"} flip={f >= 44} x={540} y={1330} h={820} shadow /> : <><Fig who="yudhishthira" pose="face3" x={540} y={1620} h={interpolate(f, [92, 166], [900, 960], held)} /><Bank y={1440} frame={f} fill="#5b3a4a" edge="#ffe9bd" /></>}<Grain /></div>;
  },
  // Down the dark road behind someone made of light
  ({ frame: f }) => <><Svg><Defs /><More /><Below frame={f} move={f * 4} /></Svg>
    <Svg><g opacity={ramp(f, 84, 104)} fill="#3b4580" stroke="#a9b8ee" strokeWidth={4} strokeLinejoin="round">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${interpolate(f, [80, 140], [1180, 960], held) - i * 285} ${1150 - 22 * (i % 2)})`}><path d="M-128 20 C-126 -12 -98 -34 -70 -26 C-40 -52 40 -40 74 -22 C104 -18 126 0 130 20 Z" /><path d="M-112 -10 C-104 0 -88 0 -78 -10 M-40 -30 C-30 -10 -34 4 -40 18 M20 -36 C26 -14 20 4 16 18" fill="none" strokeWidth={3} /></g>)}</g></Svg>
    <Svg><circle cx={780} cy={860} r={520} fill="url(#h-calm)" opacity={0.85} /></Svg>
    <Fig who="dharma" pose="side" x={790} y={1236 + step(f, 1).dy} h={760} tilt={step(f, 1).tilt} tone={LIGHT} />
    <Fig who="yudhishthira" pose="side" flip x={310} y={1262 + step(f, 0).dy} h={780} tilt={step(f, 0).tilt} tone="brightness(.72) saturate(.8)" shadow />
    <Svg><Mist frame={f} y={1290} />{[[-150, 2060, 2500], [1235, 2080, 2600]].map(([x, y, h], i) => <Thorn key={i} bare x={x + (i ? -1 : 1) * 12 * Math.sin(f / 40)} y={y} h={h} flip={i === 0} fill="#05060f" />)}</Svg><Grain /></>,
  // He turns back; voices; stay; and the pain stops
  ({ frame: f }) => {
    const ease = ramp(f, 122, 160);
    if (f >= 96 && f < 121) return <><Svg><Defs /><More /><Below frame={f} /></Svg><Crowd frame={f} o={0.9} /><Fig who="yudhishthira" pose="face4" x={540} y={1600} h={interpolate(f, [96, 100, 121], [900, 960, 975], held)} tone="brightness(.82) saturate(.85)" /><Bank y={1430} frame={f} fill="#15142e" edge="#3a3456" /><Grain /></>;
    return <><Svg><Defs /><More /><Below frame={f} move={-f * 1.5} warm={1 - 0.9 * ease} /></Svg><Crowd frame={f} o={ramp(f, 44, 70)} calm={ease} />
      <Svg>{f < 96 ? [0, 1, 2].map((i) => { const t = ((f - 46 + i * 14) % 42) / 42; return f < 46 + i * 5 ? null : <g key={i} fill="none" stroke="#a9b8ee" strokeWidth={7} opacity={0.7 * (1 - t)}><path d={`M${190 + 200 * t} ${700 - 60 * t} q70 130 0 260`} /><path d={`M${890 - 200 * t} ${700 - 60 * t} q-70 130 0 260`} /></g>; }) : null}<circle cx={540} cy={860} r={780 * ease} fill="url(#h-calm)" opacity={0.9} />
        <g fill="none" stroke="#ffe9b4" strokeWidth={6} strokeLinecap="round" opacity={0.75 * ease}>{[0, 1, 2, 3, 4, 5].map((i) => { const x = ((i * 230 + f * 7) % 1400) - 200; return <path key={i} d={`M${x} ${640 + 90 * i} c60 -34 120 34 190 0 c34 -18 22 -52 -8 -44`} />; })}</g></Svg>
      {f < 121 ? <Fig who="yudhishthira" pose={f < 20 || f > 62 ? "side" : "side"} flip={f < 16} x={interpolate(f, [16, 58], [600, 520], held)} y={1262 + (f < 58 ? step(f, 0).dy : 0)} h={800} tilt={f < 58 ? step(f, 0).tilt : 0} tone="brightness(.74) saturate(.8)" shadow /> : <Fig who="yudhishthira" pose="front" x={540} y={1256} h={820} tone={`brightness(${0.78 + 0.24 * ease})`} shadow />}
      <Svg><Mist frame={f} y={1300} /></Svg><Grain /></>;
  },
  // Who are you? Four voices, four faces
  ({ frame: f }) => <><Svg><Defs /><More /><Below frame={f} warm={0.55} /></Svg>
    {f < 63 ? <><Crowd frame={f} o={0.85} /><Fig who="yudhishthira" pose={f < 36 ? "face4" : "face3"} x={540} y={1600} h={interpolate(f, [0, 63], [880, 940], held)} tone="brightness(.85) saturate(.9)" /></> : f < 114 ? <Karna frame={f} from={63} to={114} /> : <><Svg><circle cx={540} cy={900} r={520} fill="url(#h-calm)" opacity={0.35} /></Svg><Out who="bhima" from={114} to={150} frame={f} /><Out who="arjuna" from={150} to={188} frame={f} /><Out who="draupadi" from={188} to={400} frame={f} /></>}
    <Bank y={1430} frame={f} fill="#15142e" edge="#3a3456" /><Grain /></>,
  // Tell your gods; I am staying here
  ({ frame: f }) => {
    const go = ramp(f, 60, 100), stay = ramp(f, 108, 122);
    return f < 48 ? <><Svg><Defs /><More /><Below frame={f} warm={0.5} /><circle cx={860} cy={760} r={560} fill="url(#h-calm)" opacity={0.7} /></Svg><Fig who="yudhishthira" pose="face2" x={500} y={1610} h={interpolate(f, [0, 48], [900, 960], held)} tilt={1.4 * Math.sin(f / 4)} tone="brightness(.92)" /><Bank y={1430} frame={f} fill="#15142e" edge="#3a3456" /><Grain /></>
      : <><Svg><Defs /><More /><Below frame={f} warm={0.5} /><path d="M760 -60 H1010 L960 1200 H650 Z" fill="#ffe9b4" filter="url(#h-haze)" opacity={0.42 * (1 - go)} /></Svg><Crowd frame={f} o={ramp(f, 84, 110)} calm={1} />
        <Svg><circle cx={540} cy={900} r={760 * stay} fill="url(#h-calm)" opacity={0.9} /></Svg>
        <Fig who="dharma" pose="side" x={interpolate(go, [0, 1], [800, 900])} y={interpolate(go, [0, 1], [1230, 380])} h={interpolate(go, [0, 1], [740, 300])} o={1 - ramp(f, 90, 104)} tone={LIGHT} />
        <Fig who="yudhishthira" pose={stay ? "front" : "side"} flip={!stay} x={interpolate(f, [48, 104, 116], [330, 330, 540], held)} y={1256} h={interpolate(f, [48, 108, 146], [800, 800, 880], held)} tone={`brightness(${0.82 + 0.2 * stay})`} shadow /><Svg><Mist frame={f} y={1300} /></Svg><Grain /></>;
  },
  // The gods bring the light; a test; an old lie; his family
  ({ frame: f }) => {
    const day = ramp(f, 34, 78), t = 1 - (1 - ramp(f, 4, 60)) ** 3;
    if (f < 98) return <><Svg><Defs /><More /><Below frame={f} warm={0.5 * (1 - day)} /></Svg><div style={{ position: "absolute", inset: 0, clipPath: `circle(${interpolate(f, [2, 34, 78], [90, 420, 1700], held)}px at 640px 620px)` }}><Svg><Sky fill="p-dawn" /><Beams x={640} y={620} frame={f} o={0.8} /><path d="M-60 1190 C240 1150 640 1210 1140 1170 V1980 H-60 Z" fill="#e9b765" stroke={INK} strokeWidth={5} /></Svg></div>
      <Svg><circle cx={640} cy={760} r={620} fill="url(#p-glow)" opacity={t} /></Svg><Fig who="indra" pose="front" x={500} y={interpolate(t, [0, 1], [260, 1130])} h={680} tone="drop-shadow(0 0 24px #fff2b0)" /><Fig who="dharma" pose="front" x={820} y={interpolate(t, [0, 1], [200, 1150])} h={680} tone="drop-shadow(0 0 24px #fff2b0)" />
      <Svg><Cloud x={500} y={interpolate(t, [0, 1], [300, 1160])} s={1.15} /><Cloud x={840} y={interpolate(t, [0, 1], [240, 1180])} s={1.2} /></Svg><Fig who="yudhishthira" pose="back" x={200} y={1500} h={880} tone={`brightness(${0.6 + 0.3 * day})`} /><Petals frame={f} o={day} /><Grain /></>;
    if (f < 133) return <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={540} y={860} frame={f} o={0.9} /><circle cx={540} cy={900} r={620} fill="url(#p-glow)" /></Svg><Fig who="dharma" pose="face1" x={540} y={1600} h={interpolate(f, [98, 133], [940, 980], held)} /><Bank y={1400} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Petals frame={f} n={24} /><Grain /></>;
    if (f < 194) return <><Svg><Defs /><More /><Sky fill="p-dusk" /></Svg><Vision x={700} y={690} r={300} o={ramp(f, 138, 150)}><Svg><Sky fill="h-war" /><circle cx={760} cy={650} r={170} fill="#ffd48a" /><path d="M300 850 H1100 V1100 H300 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /><Tusker x={680} y={870} s={3.3} />{[0, 1, 2, 3, 4].map((i) => <Stuck key={i} x={460 + i * 120} y={890 + 24 * (i % 2)} h={90} a={-20 + 11 * i} />)}</Svg></Vision>
      <Fig who="yudhishthira" pose="face3" x={360} y={1600} h={interpolate(f, [133, 194], [800, 840], held)} tilt={-1.5} /><Bank y={1410} frame={f} /><Grain /></>;
    return <><Svg><Defs /><More /><Sky fill="p-dawn" /><Beams x={540} y={800} frame={f} o={0.9} /><Palace x={540} y={720} s={0.62} frame={f} /><circle cx={540} cy={900} r={640} fill="url(#p-glow)" opacity={0.85} /></Svg>
      <Cam s={interpolate(f, [194, 250], [1, 1.06], held)} cx={540}>{([["nakula", 105, 660, -30], ["sahadeva", 985, 655, -30], ["bhima", 300, 750, -20], ["arjuna", 800, 710, -20], ["draupadi", 660, 640, 6], ["yudhishthira", 470, 740, 16]] as [Who, number, number, number][]).map(([w, x, h, dy], i) => <Fig key={w} who={w} pose="front" x={x} y={FEET - 20 + dy} h={h} tilt={0.7 * Math.sin(f / 12 + i)} tone="brightness(1.1) saturate(1.1) drop-shadow(0 0 16px #fff2b0)" />)}</Cam>
      <Svg>{[[80, 1300, 1.5], [540, 1330, 1.8], [1000, 1300, 1.5]].map(([x, y, s], i) => <Cloud key={i} x={x + 12 * Math.sin(f / 24 + i)} y={y} s={s} />)}</Svg><Petals frame={f} /><Grain /></>;
  },
  // The question: an empty heaven, or the dark with them in it
  ({ frame: f }) => <><Svg><Defs /><More /><Below frame={f} warm={0.5} /></Svg><Crowdlet frame={f} /><div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 960px 0, 380px 1920px, 0 1920px)" }}><Svg><Sky fill="p-dawn" /><Beams x={260} y={800} frame={f} o={0.6} /><Palace x={290} y={900} s={0.6} frame={f} /><path d="M-60 1180 C140 1150 400 1190 620 1170 V1980 H-60 Z" fill="#e9b765" stroke={INK} strokeWidth={5} /></Svg></div>
    <Svg><path d="M963 -10 L377 1930" stroke="#ffe9a8" strokeWidth={9} /></Svg><Fig who="yudhishthira" pose="back" x={560} y={1262} h={640} tilt={2.2 * Math.sin(f / 16)} shadow /><Grain /></>,
  // Teaser: the elephant, and the man who lied
  ({ frame: f }) => <><Svg><Defs /><More /><Sky fill="h-war" /><circle cx={660} cy={760} r={270} fill="#ffd48a" /><circle cx={660} cy={760} r={560} fill="url(#p-glow)" opacity={0.6} /><War frame={f} move={f * 0.7} /><Tusker x={interpolate(f, [0, 170], [660, 620], held)} y={1150} s={4.3} /></Svg>
    <Fig who="yudhishthira" pose="face3" x={interpolate(f, [52, 72], [-320, 250], held)} y={1500} h={680} /><Bank y={1290} frame={f} fill="#3a1d28" edge="#a5563c" /><Grain /></>,
];

// The four of them, small, on the dark side of the question
const Crowdlet: React.FC<{ frame: number }> = ({ frame: f }) => <><Svg><circle cx={850} cy={960} r={330} fill="url(#h-calm)" opacity={0.6} /></Svg>{([["bhima", 750, 500], ["arjuna", 868, 480], ["draupadi", 962, 435], ["nakula", 1045, 465]] as [Who, number, number][]).map(([w, x, h], i) => <Fig key={w} who={w} pose="front" x={x} y={1215 + 8 * (i % 2)} h={h} tilt={1.1 * Math.sin(f / 13 + i)} tone="brightness(.5) saturate(.7) drop-shadow(0 0 9px #6f86c8)" />)}</>;
