// New characters made from SB's own sheets: other clothes, hair, skin and ornaments on the same drawings.
// engine/wardrobe.py renders one frame per picture and cuts it to size; the results go to data/cast/, which is not in the repo.
import { useCallback, useState } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";

export type Job = { name: string; base: string; pose: string; w: number; h: number; top: number; side: number };
type HSV = [number, number, number]; // hue 0-360, saturation, brightness
type Part = "skin" | "cloth" | "sash" | "gold" | "hair";
type Colours = Partial<Record<Part, HSV>>;
type Look = { base: string; colours: Colours; blouse?: HSV; plate?: boolean; cap?: "loose" | "knot" | "veil"; hair?: string; shine?: string; veil?: [string, string]; bow?: boolean; mark?: boolean; archer?: boolean; bare?: boolean; extra?: (pose: string, base: string) => React.ReactNode };
const INK = "#1d130d";

// What each part of a base sheet looks like: hue, saturation and brightness from-to, and its middle tone.
// `body` and `face` say where on a standing figure or a portrait it can be: from-to down the picture, then how far right it starts.
type Rule = { part: Part; hsv: [number, number, number, number, number, number]; mid: [number, number]; body?: number[]; face?: number[] };
const R = (part: Part, hsv: Rule["hsv"], mid: Rule["mid"], body?: number[], face?: number[]): Rule => ({ part, hsv, mid, body, face });
const people = (cloth: Rule["hsv"], skin: Rule["mid"], hem: number, long = 0.24, neck = 0.76, plain = false): Rule[] => [
  R("sash", [195, 295, 0.07, 1, 0.08, 0.68], [0.42, 0.36], [0.155, 0.74], [0.7, 1, 0.42]), R("hair", [0, 360, 0, 0.29, 0.08, 0.88], [0.12, 0.36], [0, long], [0, 1]), R("sash", [195, 295, 0.2, 1, 0.08, 0.68], [0.42, 0.36], undefined, [0.7, 1]),
  R("cloth", cloth, [0.46, 0.5], [0.165, hem], [neck, 1]), ...(plain ? [R("sash", [0, 360, 0, 0.34, 0.1, 0.66], [0.2, 0.36], [0.24, 0.74], [0.8, 1, 0.5])] : []), R("skin", [6, 40, 0.28, 0.95, 0.3, 1], skin, undefined, undefined)];
const PARTS: Record<string, Rule[]> = {
  rama: [R("cloth", [205, 245, 0.5, 1, 0.1, 0.75], [0.62, 0.38]), R("cloth", [205, 245, 0.3, 1, 0.1, 0.43], [0.55, 0.33]), R("skin", [188, 226, 0.1, 0.52, 0.3, 1], [0.27, 0.64]), R("hair", [0, 50, 0.08, 0.6, 0.1, 0.32], [0.3, 0.2]), R("gold", [24, 52, 0.3, 1, 0.3, 1], [0.6, 0.72])],
  dharma: [R("hair", [200, 270, 0.1, 1, 0.05, 0.6], [0.3, 0.24]), R("cloth", [18, 66, 0, 0.3, 0.42, 1], [0.15, 0.92], [0.2, 1], [0.72, 1, 0.5]), R("gold", [41, 54, 0.3, 0.8, 0.4, 1], [0.45, 0.85]), R("gold", [28, 54, 0.57, 1, 0.4, 1], [0.6, 0.8]), R("skin", [8, 46, 0.2, 0.8, 0.4, 1], [0.4, 0.94])],
  indra: [R("sash", [200, 250, 0.25, 1, 0.1, 0.7], [0.5, 0.4]), R("cloth", [28, 62, 0, 0.5, 0.42, 1], [0.28, 0.86], [0.24, 1], [0.86, 1, 0.5]), R("gold", [38, 54, 0.5, 1, 0.45, 1], [0.65, 0.85]), R("skin", [16, 40, 0.3, 0.9, 0.42, 1], [0.6, 0.88])],
  draupadi: people([4, 32, 0.28, 0.85, 0.1, 1], [0.48, 0.55], 0.86, 0.36),
  yudhishthira: people([25.5, 42, 0.22, 0.6, 0.12, 0.84], [0.56, 0.8], 0.822, 0.24, 0.66, true), arjuna: people([23.4, 42, 0.25, 0.62, 0.12, 0.62], [0.5, 0.58], 0.74),
  bhima: people([10, 38, 0.27, 0.6, 0.12, 0.6], [0.56, 0.76], 0.72), nakula: people([10, 38, 0.27, 0.58, 0.12, 0.66], [0.55, 0.82], 0.74), sahadeva: people([10, 38, 0.27, 0.6, 0.12, 0.62], [0.55, 0.78], 0.74),
};

// Where a part shares its colour with its neighbour: inside the path, pixels of the parts named go to `to`. "wood" keeps the staff as it was drawn.
type Zone = { to: Part | "wood"; of: Part[]; d: string };
const all: Part[] = ["skin", "cloth", "sash", "hair", "gold"], wood = (d: string): Zone => ({ to: "wood", of: all, d }), flesh = (d: string): Zone => ({ to: "skin", of: ["cloth"], d }), drape = (d: string): Zone => ({ to: "cloth", of: ["skin"], d }), shawl = (d: string): Zone => ({ to: "sash", of: ["hair"], d });
const ZONES: Record<string, Record<string, Zone[]>> = {
  rama: {
    front: [drape("M207 201 L280 228 L240 348 L234 402 H82 L84 370 L147 321 L185 261 Z M272 375 L296 354 L318 362 L305 381 L283 397 Z")], turn: [drape("M214 201 L268 231 L244 348 L238 405 H100 L98 370 L173 321 L200 261 Z")], side: [drape("M192 218 L230 300 V405 L137 408 L132 370 L186 337 L208 294 Z")],
  },
  yudhishthira: {
    front: [wood("M0 120 H78 V326 H0 Z M20 400 H92 V910 H20 Z"), drape("M100 205 H338 V724 H92 Z"), flesh("M0 328 L62 318 L80 296 L128 318 L120 360 L60 402 L0 402 Z M338 312 L396 290 V570 H345 L338 500 Z"), shawl("M300 172 L330 160 L364 190 V226 H268 L290 196 Z")],
    side: [wood("M0 120 H60 V322 H0 Z M25 390 H100 V880 H25 Z"), drape("M118 205 H330 V724 H110 Z"), flesh("M8 326 H60 L130 338 L122 388 H8 Z M232 312 L302 296 L320 330 L298 424 L252 500 L246 556 H198 L194 500 L232 430 Z"), shawl("M205 224 L236 182 L262 168 L318 172 L340 224 Z")],
    back: [wood("M352 125 H396 V328 H352 Z M312 398 H382 V890 H312 Z"), drape("M40 215 H300 V724 H34 Z"), flesh("M5 300 L52 318 L50 440 L40 550 H5 Z M280 300 L330 300 L345 330 L392 332 V398 L330 395 L275 340 Z"), shawl("M35 160 L110 158 L122 226 H35 Z")],
    turn: [wood("M0 125 H52 V328 H0 Z M30 398 H104 V895 H30 Z"), drape("M130 210 H360 V724 H128 Z"), flesh("M12 330 L60 332 L88 300 L150 318 L150 345 L75 396 H12 Z M350 318 L412 296 L418 350 L395 480 L372 566 H335 L332 500 L362 430 Z"), shawl("M318 226 L328 176 L385 192 L394 226 Z")],
    ...Object.fromEntries([1, 2, 3, 4].map((n) => [`face${n}`, [shawl("M352 350 L404 320 L470 330 L504 350 V447 H300 Z"), { to: "cloth" as const, of: ["hair" as const], d: "M0 360 L110 345 L150 372 L240 400 V447 H0 Z" }]])),
  },
  draupadi: {
    front: [wood("M342 160 H396 V300 H342 Z M340 356 H372 V600 L360 890 H318 L326 620 L338 600 Z")], turn: [wood("M346 170 H398 V303 H346 Z M336 354 H368 L352 600 L330 870 H300 L318 640 L332 560 Z")],
    side: [wood("M286 172 H338 V302 H286 Z M280 352 H310 L292 600 L276 855 H246 L262 640 Z")], back: [wood("M344 172 H392 V305 H344 Z M340 368 H370 L358 600 L346 865 H314 L328 600 Z")],
  },
  sahadeva: {
    front: [wood("M312 180 H366 V348 H312 Z M296 408 H352 V940 H296 Z"), drape("M58 225 L95 235 L120 290 L200 270 V704 H38 L48 500 L62 400 Z"), flesh("M268 340 L316 345 H366 V410 L270 406 Z")],
    side: [wood("M296 185 H344 V350 H296 Z M260 404 H328 V895 H260 Z"), drape("M140 240 L185 250 L232 620 L226 706 H38 V610 H120 L160 592 L158 520 L135 420 V330 Z"), flesh("M225 348 H332 V406 H230 Z")],
    back: [wood("M0 180 H54 V346 H0 Z M15 406 H74 V910 H15 Z"), drape("M170 190 L330 200 L335 330 L305 420 L330 706 H95 V640 H180 Z"), flesh("M0 346 H92 V406 H0 Z")],
    turn: [wood("M328 180 H383 V348 H328 Z M298 408 H368 V915 H298 Z"), drape("M70 240 L120 290 L210 262 L262 700 H36 L42 590 H80 L88 500 L78 420 Z"), flesh("M272 340 H383 V408 H272 Z")],
  },
  arjuna: {
    front: [wood("M365 130 H412 V346 H365 Z M333 422 H394 V935 H333 Z"), drape("M60 215 L100 215 L150 265 L200 240 H225 L235 640 H305 V655 H56 L62 540 L85 420 Z"), flesh("M300 225 L345 225 L370 340 L412 345 V422 H345 L300 330 Z M0 225 L45 225 L80 300 L58 440 L54 590 H0 Z")],
    side: [wood("M285 135 H330 V346 H285 Z M233 408 H308 V900 H233 Z"), drape("M95 210 L130 200 L165 270 L190 655 H12 V590 L80 585 L130 580 L128 500 L90 400 L105 300 Z"), flesh("M200 345 H322 V408 H200 Z M10 225 L95 225 L98 300 L82 400 L126 500 V578 H72 L20 440 Z")],
    back: [wood("M368 130 H410 V346 H368 Z M333 408 H394 V910 H333 Z"), drape("M50 215 L320 205 L290 250 L275 400 L314 540 V655 H62 L70 540 L95 400 L75 260 Z"), flesh("M296 240 L340 240 L360 345 H410 V408 H330 Z")],
    turn: [wood("M388 130 H429 V346 H388 Z M333 412 H416 V910 H333 Z"), drape("M85 215 L150 262 L235 240 L290 655 H42 V590 H95 V500 L80 440 L105 330 Z"), flesh("M295 230 L330 240 L360 345 H429 V412 H340 L296 370 Z M0 210 L80 225 L98 300 L76 430 L92 500 V580 H40 L0 440 Z")],
  },
  bhima: {
    front: [wood("M0 160 H62 V330 H0 Z M32 406 H102 V915 H32 Z"), flesh("M0 330 H82 V410 H0 Z")], side: [wood("M400 170 H470 V328 H400 Z M345 408 H440 V880 H345 Z"), flesh("M300 335 H440 V412 H300 Z M160 640 H400 V925 H60 V655 Z")],
    back: [wood("M455 165 H505 V328 H455 Z M405 406 H505 V895 H405 Z"), flesh("M340 200 L440 200 L505 330 V410 H400 Z M0 200 H88 L62 590 H0 Z M100 690 H400 V913 H60 Z")], turn: [wood("M0 155 H45 L68 480 L114 910 H70 L30 480 Z")],
  },
  nakula: {
    front: [wood("M318 165 H364 V340 H318 Z M298 392 H348 V930 H298 Z"), drape("M60 170 L105 175 L160 262 L205 235 V655 H40 L48 560 L62 440 Z"), flesh("M280 338 H364 V392 H280 Z")],
    side: [wood("M290 168 H336 V336 H290 Z M246 388 H326 V895 H232 V720 H246 Z"), drape("M100 180 L150 190 L205 300 L222 655 H34 V565 L112 565 L160 560 V500 L108 380 Z"), flesh("M224 330 H330 V388 H224 Z")],
    back: [wood("M320 165 H364 V336 H320 Z M298 392 H348 V910 H298 Z"), drape("M150 330 L265 200 L262 300 L255 400 L290 655 H50 V600 H155 Z"), flesh("M262 220 L296 230 L320 336 H364 V392 H300 Z")],
    turn: [wood("M340 165 H389 V340 H340 Z M298 392 H366 V900 H298 Z"), drape("M70 180 L125 185 L175 270 L212 240 V655 H30 V560 H82 L84 480 L66 400 Z"), flesh("M272 338 H389 V392 H272 Z")],
  },
};
// Places on the drawings, in their own pixels. Rama's and Dharma's sheets share one figure: head middle, half width of the head, hairline, brow, top of the hair.
type Head = { cx: number; w: number; top: number; line: number; low: number; kind: "front" | "turn" | "side" | "back" };
const HEAD: Record<string, Record<string, Head>> = {
  rama: { front: { cx: 160, w: 53, top: 44, line: 92, low: 116, kind: "front" }, turn: { cx: 168, w: 53, top: 44, line: 94, low: 118, kind: "turn" }, side: { cx: 157, w: 55, top: 44, line: 90, low: 126, kind: "side" }, back: { cx: 244, w: 53, top: 44, line: 128, low: 128, kind: "back" }, face: { cx: 228, w: 97, top: 60, line: 152, low: 198, kind: "front" } },
  dharma: { front: { cx: 191, w: 56, top: 42, line: 92, low: 116, kind: "front" }, turn: { cx: 178, w: 56, top: 42, line: 92, low: 118, kind: "turn" }, side: { cx: 104, w: 56, top: 42, line: 88, low: 124, kind: "side" }, back: { cx: 166, w: 56, top: 42, line: 126, low: 126, kind: "back" }, face: { cx: 217, w: 95, top: 30, line: 108, low: 150, kind: "front" } },
};
const head = (base: string, pose: string) => HEAD[base]?.[pose.startsWith("face") ? "face" : pose];
// The crown: everything above its lower edge
const crown = ({ cx, w, line, low, kind }: Head) => kind === "back" ? `M${cx - w - 30} -20 H${cx + w + 30} V${line - 4} Q${cx} ${line + 6} ${cx - w - 30} ${line - 4} Z`
  : kind === "side" ? `M${cx - w - 30} -20 H${cx + w + 40} V${line - 2} L${cx + w - 2} ${line + 1} C${cx + w * 0.4} ${line + 2} ${cx - w * 0.3} ${low - 8} ${cx - w - 30} ${low + 2} Z`
  : `M${cx - w - 40} -20 H${cx + w + 40} V${low - (kind === "turn" ? 12 : 0)} L${cx + w - 4} ${low - (kind === "turn" ? 12 : 2)} C${cx + w * 0.72} ${line + 4} ${cx + w * 0.4} ${line - 2} ${cx} ${line + 1} C${cx - w * 0.4} ${line - 2} ${cx - w * 0.72} ${line + 8} ${cx - w + 4} ${low} H${cx - w - 40} Z`;

// Hair in place of the crown, combed from a centre parting, loose or in a topknot. It runs into the hair that is already on the sheet.
const Hair: React.FC<{ at: Head; fill: string; shine: string; knot?: boolean }> = ({ at: { cx, w, top: t0, line, low, kind }, fill, shine, knot }) => {
  const k = w / 95, sw = Math.max(2.2, 4.2 * k), X = (v: number) => cx + v * w, top = t0 + 4 * k, turn = kind === "turn", mid = turn ? 0.3 : 0, right = turn ? 0.98 : 1.06;
  const over = kind === "side" ? `M${X(-0.98)} ${low + w * 0.34} C${X(-1.2)} ${low - w * 0.3} ${X(-0.86)} ${top} ${X(0.04)} ${top} C${X(0.62)} ${top} ${X(1)} ${top + w * 0.4} ${X(0.98)} ${line + 5}`
    : `M${X(-1.06)} ${low + w * 0.44} C${X(-1.24)} ${low - w * 0.3} ${X(-0.86)} ${top} ${cx} ${top} C${X(right - 0.2)} ${top} ${X(right + 0.18)} ${low - w * 0.3} ${X(right)} ${low + w * (turn ? 0.2 : 0.44)}`;
  const under = kind === "side" ? `C${X(0.76)} ${line + 2} ${X(0.5)} ${line + w * 0.16} ${X(0.34)} ${low + w * 0.02} C${X(0.2)} ${low + w * 0.16} ${X(0)} ${low + w * 0.24} ${X(-0.16)} ${low + w * 0.3}`
    : kind === "back" ? "" : `M${X(right - 0.1)} ${low + w * (turn ? 0.1 : 0.3)} C${X(right - 0.16)} ${low - w * 0.12} ${X(0.66)} ${line + w * 0.14} ${X(mid)} ${line + 3 * k} C${X(-0.66 + mid * 0.4)} ${line + w * 0.14} ${X(-0.9)} ${low - w * 0.12} ${X(-0.94)} ${low + w * 0.3}`;
  const whole = kind === "side" ? `${over} ${under} Z` : kind === "back" ? `${over} Z` : `${over} L${X(right - 0.1)} ${low + w * (turn ? 0.1 : 0.3)} ${under.slice(under.indexOf("C"))} Z`;
  return (
    <g stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {knot ? <><path d={`M${X(-0.26)} ${top + 10 * k} C${X(-0.6)} ${top - 14 * k} ${X(-0.4)} ${top - 50 * k} ${X(kind === "side" ? -0.08 : 0)} ${top - 50 * k} C${X(0.4)} ${top - 50 * k} ${X(0.58)} ${top - 14 * k} ${X(0.26)} ${top + 10 * k} Z`} fill={fill} /><path d={`M${X(-0.26)} ${top - 14 * k} C${X(-0.1)} ${top - 36 * k} ${X(0.16)} ${top - 38 * k} ${X(0.28)} ${top - 20 * k}`} fill="none" stroke={shine} strokeWidth={sw * 0.7} /></> : null}
      <path d={whole} fill={fill} stroke="none" /><path d={over} fill="none" />{under ? <path d={kind === "side" ? `M${X(0.98)} ${line + 5} ${under}` : under} fill="none" strokeWidth={sw * 0.8} /> : null}
      {knot ? <path d={`M${X(-0.27)} ${top + 6 * k} Q${cx} ${top - 5 * k} ${X(0.27)} ${top + 6 * k}`} fill="none" stroke="#a8472c" strokeWidth={9 * k} /> : null}
      <g fill="none" stroke={shine} strokeWidth={sw * 0.8} opacity={0.55}>{kind === "side" ? [0.3, 0.62, 0.92].map((t) => <path key={t} d={`M${X(0.7 - t * 0.5)} ${line - w * 0.08 - t * 20 * k} C${X(0.1 - t * 0.4)} ${top + w * (0.2 + 0.2 * (1 - t))} ${X(-0.5 - 0.2 * t)} ${top + w * (0.36 + 0.26 * (1 - t))} ${X(-0.66 - 0.26 * t)} ${low + w * 0.1}`} />)
        : kind === "back" ? [-0.62, -0.24, 0.2, 0.6].map((t) => <path key={t} d={`M${X(t * 0.34)} ${top + 14 * k} C${X(t * 0.9)} ${top + w * 0.3} ${X(t * 1.2)} ${top + w * 0.7} ${X(t * 1.1)} ${low + w * 0.3}`} />)
        : [0.34, 0.66, 0.94].flatMap((t) => [-1, 1].map((d) => <path key={`${t}${d}`} d={`M${X(mid + d * t * 0.16)} ${top + 12 * k + (1 - t) * 26 * k} C${X(mid + d * t * 0.6)} ${top + w * (0.16 + 0.3 * (1 - t))} ${X(d * (0.56 + t * 0.34))} ${line - w * (0.04 + 0.1 * t)} ${X(d * (0.72 + t * 0.24))} ${low - w * 0.04}`} />))}</g>
      {kind === "front" || turn ? <path d={`M${X(mid * 0.7)} ${top + 3} Q${X(mid)} ${(top + line) / 2} ${X(mid)} ${line + 2 * k}`} fill="none" strokeWidth={sw * 0.7} opacity={0.8} /> : null}
    </g>
  );
};

// A sari drawn up over the head, falling over both shoulders
const Veil: React.FC<{ at: Head; cloth: string; edge: string; hair: string; face: boolean }> = ({ at: { cx, w, top, line, low, kind }, cloth, edge, hair, face }) => {
  const X = (v: number) => cx + v * w, Y = (v: number) => low + v * w, k = w / 95, sw = Math.max(2.4, 4.4 * k), t = top - 8 * k, E = face ? 9 : 3.3, band = (d: string, b = 13 * k, i = 0) => <g key={i} fill="none"><path d={d} strokeWidth={b + sw} /><path d={d} stroke={edge} strokeWidth={b} /></g>;
  if (kind === "side") {
    const inner = `M${X(0.9)} ${line - w * 0.1} C${X(0.5)} ${line} ${X(-0.02)} ${Y(0)} ${X(-0.08)} ${Y(0.5)} C${X(-0.24)} ${Y(1.2)} ${X(0.3)} ${Y(1.6)} ${X(0.2)} ${Y(E)}`;
    return <g stroke={INK} strokeWidth={sw} strokeLinejoin="round"><path d={`M${X(0.96)} ${line + 6} C${X(0.6)} ${line + 2} ${X(0.34)} ${Y(0)} ${X(0.2)} ${Y(0.4)} L${X(-0.4)} ${Y(0)} L${X(0.4)} ${top + w * 0.2} Z`} fill={hair} /><path d={`M${X(0.9)} ${line - w * 0.1} C${X(0.76)} ${t} ${X(0.1)} ${t - 3} ${X(-0.3)} ${t + w * 0.1} C${X(-1.4)} ${t + w * 0.5} ${X(-1.1)} ${Y(0.9)} ${X(-1.6)} ${Y(1.5)} C${X(-1.9)} ${Y(2)} ${X(-1.8)} ${Y(2.8)} ${X(-1.7)} ${Y(E + 0.1)} Q${X(-0.8)} ${Y(E + 0.4)} ${X(0.2)} ${Y(E)} C${X(0.3)} ${Y(1.6)} ${X(-0.24)} ${Y(1.2)} ${X(-0.08)} ${Y(0.5)} C${X(-0.02)} ${Y(0)} ${X(0.5)} ${line} ${X(0.9)} ${line - w * 0.1} Z`} fill={cloth} />
      <path d={`M${X(-0.3)} ${t + w * 0.4} C${X(-0.9)} ${Y(0)} ${X(-0.7)} ${Y(1)} ${X(-1.1)} ${Y(1.7)} C${X(-1.3)} ${Y(2.2)} ${X(-1.2)} ${Y(2.7)} ${X(-1.1)} ${Y(E + 0.1)} M${X(-0.4)} ${Y(1)} C${X(-0.5)} ${Y(1.8)} ${X(-0.4)} ${Y(2.6)} ${X(-0.4)} ${Y(E)}`} fill="none" strokeWidth={sw * 0.6} opacity={0.5} />{band(inner)}{face ? null : band(`M${X(-1.7)} ${Y(E + 0.1)} Q${X(-0.8)} ${Y(E + 0.4)} ${X(0.2)} ${Y(E)}`)}</g>;
  }
  if (kind === "back") return <g stroke={INK} strokeWidth={sw} strokeLinejoin="round"><path d={`M${cx} ${t} C${X(1.1)} ${t} ${X(1.26)} ${Y(0)} ${X(1.34)} ${Y(0.8)} C${X(2.1)} ${Y(1.3)} ${X(2.5)} ${Y(2)} ${X(2.5)} ${Y(3.2)} Q${cx} ${Y(4.4)} ${X(-2.5)} ${Y(3.2)} C${X(-2.5)} ${Y(2)} ${X(-2.1)} ${Y(1.3)} ${X(-1.34)} ${Y(0.8)} C${X(-1.26)} ${Y(0)} ${X(-1.1)} ${t} ${cx} ${t} Z`} fill={cloth} /><path d={`M${X(-0.5)} ${Y(0.2)} C${X(-0.8)} ${Y(1.2)} ${X(-1.3)} ${Y(2.2)} ${X(-1.4)} ${Y(3.5)} M${X(0.5)} ${Y(0.2)} C${X(0.8)} ${Y(1.2)} ${X(1.3)} ${Y(2.2)} ${X(1.4)} ${Y(3.5)} M${cx} ${Y(0.5)} V${Y(3.7)}`} fill="none" strokeWidth={sw * 0.6} opacity={0.5} />{band(`M${X(-2.5)} ${Y(3.2)} Q${cx} ${Y(4.4)} ${X(2.5)} ${Y(3.2)}`)}</g>;
  const o = kind === "turn" ? 0.1 : 0, half = (d: number) => `${X(d * 0.72 + o)} ${line - w * 0.2} C${X(d * 1.0 + o)} ${Y(-0.2)} ${X(d * 1.1 + o)} ${Y(0.6)} ${X(d * 0.98)} ${Y(1.2)} C${X(d * 0.86)} ${Y(1.6)} ${X(d * 1.0)} ${Y(2.2)} ${X(d * 1.02)} ${Y(E)}`;
  const side = (d: number) => `M${X(o)} ${t} C${X(d * 1.04)} ${t} ${X(d * 1.34)} ${t + w * 0.7} ${X(d * 1.3)} ${Y(0.3)} C${X(d * 1.3)} ${Y(0.9)} ${X(d * 1.7)} ${Y(1.1)} ${X(d * 2.1)} ${Y(1.36)} C${X(d * 2.6)} ${Y(1.7)} ${X(d * 2.66)} ${Y(2.4)} ${X(d * 2.62)} ${Y(E - 0.2)} Q${X(d * 1.8)} ${Y(E + 0.24)} ${X(d * 1.02)} ${Y(E)} C${X(d * 1.0)} ${Y(2.2)} ${X(d * 0.86)} ${Y(1.6)} ${X(d * 0.98)} ${Y(1.2)} C${X(d * 1.1 + o)} ${Y(0.6)} ${X(d * 1.0 + o)} ${Y(-0.2)} ${X(d * 0.72 + o)} ${line - w * 0.2} Q${X(d * 0.4 + o)} ${top + w * 0.3} ${X(o)} ${top + w * 0.26} Z`;
  return (
    <g stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${X(-0.98)} ${Y(0.24)} C${X(-0.96)} ${top + w * 0.3} ${X(-0.5)} ${top + 2} ${X(o)} ${top + 2} C${X(0.5)} ${top + 2} ${X(0.96)} ${top + w * 0.3} ${X(0.98)} ${Y(kind === "turn" ? 0 : 0.24)} C${X(0.84)} ${Y(-0.14)} ${X(0.64)} ${line + w * 0.14} ${X(o)} ${line + 3 * k} C${X(-0.64)} ${line + w * 0.14} ${X(-0.84)} ${Y(-0.14)} ${X(-0.98)} ${Y(0.24)} Z`} fill={hair} />
      <g fill="none" stroke={INK} strokeWidth={sw * 0.5} opacity={0.45}>{[-0.62, -0.4, -0.2, 0, 0.2, 0.4, 0.62].map((v) => <path key={v} d={`M${X(o + v * 0.4)} ${top + w * 0.2} Q${X(o + v * 0.95)} ${top + w * 0.36} ${X(o + v * 1.12)} ${line + w * 0.2 * Math.abs(v)}`} />)}</g>
      {[-1, 1].map((d) => <path key={d} d={side(d)} fill={cloth} stroke="none" />)}
      {[-1, 1].map((d) => <path key={d} d={side(d).slice(0, side(d).indexOf(" Q"))} fill="none" />)}
      <g fill="none" strokeWidth={sw * 0.6} opacity={0.45}>{[-1, 1].map((d) => <path key={d} d={`M${X(d * 0.6)} ${t + w * 0.3} C${X(d * 1.06)} ${t + w * 0.7} ${X(d * 1.1)} ${Y(0.4)} ${X(d * 1.24)} ${Y(1.1)} C${X(d * 1.5)} ${Y(1.6)} ${X(d * 1.5)} ${Y(2.3)} ${X(d * 1.46)} ${Y(E)} M${X(d * 1.5)} ${Y(1.3)} C${X(d * 1.9)} ${Y(1.7)} ${X(d * 2)} ${Y(2.3)} ${X(d * 1.98)} ${Y(E)}`} />)}</g>
      {[-1, 1].map((d) => band(`M${half(d)}`, 13 * k, d))}{band(`M${X(-0.72 + o)} ${line - w * 0.2} Q${X(-0.4 + o)} ${top + w * 0.3} ${X(o)} ${top + w * 0.26} Q${X(0.4 + o)} ${top + w * 0.3} ${X(0.72 + o)} ${line - w * 0.2}`)}
      {face ? null : [-1, 1].map((d) => band(`M${X(d * 1.02)} ${Y(E)} Q${X(d * 1.8)} ${Y(E + 0.24)} ${X(d * 2.62)} ${Y(E - 0.2)}`, 11 * k, d))}
    </g>
  );
};

const MOUTH: Record<string, Record<string, number[]>> = { rama: { front: [160, 163, 14, 8], turn: [192, 163, 13, 8], side: [206, 161, 9, 8] } };
// Bare chest and upper arms on Rama's and Dharma's sheets, for a blouse or for armour. Skin inside these shapes changes; hands, neck and face do not.
const HAND: Record<string, string> = { front: "M96 244 L118 242 L122 286 L139 278 L139 302 L126 336 L120 362 L78 356 L82 326 L87 302 L83 266 Z", turn: "M141 244 L164 242 L168 284 L183 278 L182 302 L166 338 L152 364 L118 354 L124 326 L130 302 L127 266 Z" };
const CHEST: Record<string, Record<string, string>> = {
  dharma: { front: `M50 332 L58 256 L66 230 L100 212 L150 198 L192 246 L236 200 L330 238 L336 344 L284 338 L262 372 L112 400 L112 362 L84 334 Z ${HAND.front}`, turn: `M22 340 L40 256 L52 230 L92 212 L136 198 L192 248 L222 202 L292 238 L292 346 L250 342 L112 404 L112 362 L90 338 Z ${HAND.turn}`, side: "M14 338 L18 240 L42 208 L72 194 L112 212 L134 230 L154 300 L144 352 L100 350 L98 340 L42 340 Z", back: "M20 236 L130 196 L250 200 L306 236 L318 336 L256 342 L248 404 L60 346 L22 338 Z", face: "M-10 420 L-10 372 L60 334 L150 306 L158 346 L217 390 L276 346 L286 300 L440 326 L440 420 Z" },
  rama: { front: "M56 262 L70 218 L112 202 L122 226 L160 252 L200 226 L212 200 L266 226 L266 470 L78 470 L84 330 L62 296 Z", turn: "M62 262 L76 218 L114 202 L124 228 L176 250 L204 224 L216 204 L264 230 L266 470 L74 470 L88 330 L68 296 Z", side: "M124 210 L150 214 L186 242 L210 300 L208 470 L132 470 L134 330 Z", back: "M84 262 L120 206 L330 206 L340 262 L330 300 L322 480 L128 480 L122 300 Z", face: "M-10 450 L-10 400 L90 352 L158 334 L170 380 L228 420 L288 380 L300 330 L460 380 L460 450 Z" },
};
const chest = (base: string, pose: string) => CHEST[base]?.[pose.startsWith("face") ? "face" : pose];
// The bow in Rama's hand (and the arrows on his back), to take away for someone who carries none
const BOW: Record<string, string[]> = {
  front: ["M306 30 H420 V398 H380 L372 392 L352 396 L306 360 Z", "M306 470 L352 470 L372 482 L420 478 V930 H296 L306 700 Z", "M282 662 H420 V930 H282 Z", "M354 380 H400 V418 L380 418 L366 414 L354 402 Z", "M344 456 L360 450 L374 464 L384 470 V505 H344 Z", "M0 100 H92 L98 200 L78 208 L70 219 L52 227 L40 230 L20 260 L0 200 Z"],
  turn: ["M326 30 H430 V398 H392 L380 394 L366 398 L326 360 Z", "M326 474 L366 474 L386 482 L430 478 V930 H312 Z", "M286 662 H430 V862 H286 Z M295 862 H430 V930 H295 Z", "M370 385 H430 V418 L394 418 L378 413 Z", "M358 456 L374 450 L388 465 L398 470 V505 H358 Z", "M0 100 H92 L98 196 L78 206 L70 218 L52 226 L40 230 L20 260 L0 200 Z"],
  side: ["M268 30 H370 V398 H332 L322 394 L306 398 L268 360 Z", "M268 474 L306 474 L326 482 L370 478 V930 H252 Z", "M252 480 H370 V930 H246 V645 H252 Z", "M262 360 H282 V396 L262 388 Z", "M314 388 H350 V416 L336 416 L320 412 Z", "M304 454 L320 447 L334 463 L346 468 V505 H304 Z", "M0 100 H66 L78 180 L82 215 L80 260 L78 330 L84 374 L50 374 L0 300 Z"],
};

const EYES: Record<string, [number, number, number, number]> = { front: [191, 126, 54, 13], turn: [184, 126, 50, 13], side: [128, 126, 42, 13], face: [217, 174, 92, 24], draupadi: [228, 206, 100, 26] }; // middle, half width, half height
const Fold: React.FC<{ e: [number, number, number, number]; c: string }> = ({ e: [x, y, w, h], c }) => <g stroke={INK} strokeWidth={h * 0.17} strokeLinejoin="round"><path d={`M${x - w} ${y - h * 0.9} Q${x} ${y - h * 1.25} ${x + w} ${y - h * 0.9} L${x + w} ${y + h * 0.75} Q${x} ${y + h * 1.2} ${x - w} ${y + h * 0.75} Z`} fill={c} /><path d={`M${x - w} ${y - h * 0.2} Q${x} ${y - h * 0.5} ${x + w} ${y - h * 0.3} M${x - w} ${y + h * 0.3} Q${x} ${y + h * 0.6} ${x + w} ${y + h * 0.2}`} fill="none" strokeWidth={h * 0.1} opacity={0.5} /></g>;

const BROWN: HSV = [24, 0.52, 0.74], GOLDEN: HSV = [28, 0.44, 0.93];
export const LOOKS: Record<string, Look> = {
  // Ramayana
  lakshmana: { base: "nakula", archer: true, colours: { hair: [26, 0.35, 0.17], sash: [142, 0.42, 0.36] } },
  sita: { base: "dharma", colours: { cloth: [36, 0.72, 0.95], skin: [27, 0.42, 0.93], hair: [250, 0.36, 0.2] }, blouse: [350, 0.62, 0.62], cap: "loose", hair: "#211f33", shine: "#55527a", extra: (pose) => <Lotus pose={pose} /> },
  holyman: { base: "yudhishthira", colours: { hair: [20, 0.3, 0.16], cloth: [10, 0.72, 0.62], sash: [6, 0.75, 0.46] } },
  king: { base: "rama", colours: { skin: [25, 0.46, 0.84], cloth: [286, 0.5, 0.42] }, bow: true },
  father: { base: "yudhishthira", colours: { hair: [40, 0.05, 0.92], cloth: [33, 0.6, 0.72], sash: [30, 0.62, 0.55] } },
  mother: { base: "dharma", colours: { cloth: [96, 0.28, 0.66], skin: [25, 0.46, 0.82], hair: [30, 0.05, 0.42] }, blouse: [96, 0.32, 0.42], cap: "veil", hair: "#5d5a58", veil: ["#8fa77b", "#c9b98a"] },
  boy: { base: "dharma", colours: { cloth: [30, 0.42, 0.88], skin: [26, 0.46, 0.86], gold: [26, 0.5, 0.6], hair: [14, 0.34, 0.17] }, blouse: [28, 0.36, 0.76], cap: "knot", hair: "#2b1f1c", shine: "#66503f" },
  redboy: { base: "dharma", colours: { cloth: [4, 0.72, 0.74], skin: [26, 0.46, 0.86], gold: [26, 0.5, 0.6], hair: [14, 0.34, 0.17] }, blouse: [2, 0.7, 0.56], cap: "knot", hair: "#2b1f1c", shine: "#66503f" },
  eldest: { base: "dharma", colours: { cloth: [214, 0.34, 0.66], skin: [26, 0.46, 0.84], gold: [26, 0.5, 0.6], hair: [14, 0.34, 0.17] }, blouse: [214, 0.34, 0.5], cap: "knot", hair: "#2b1f1c", shine: "#66503f" },
  youngest: { base: "dharma", colours: { cloth: [96, 0.34, 0.68], skin: [27, 0.44, 0.9], gold: [26, 0.5, 0.6], hair: [14, 0.34, 0.17] }, blouse: [96, 0.34, 0.52], cap: "knot", hair: "#2b1f1c", shine: "#66503f" },
  sage: { base: "bhima", colours: { hair: [24, 0.2, 0.3], cloth: [22, 0.8, 0.78], sash: [14, 0.78, 0.5] } },
  son1: { base: "nakula", bare: true, colours: { hair: [24, 0.3, 0.15], cloth: [34, 0.62, 0.74], sash: [20, 0.62, 0.5] } },
  son2: { base: "sahadeva", bare: true, colours: { hair: [24, 0.3, 0.15], cloth: [28, 0.66, 0.7], sash: [44, 0.6, 0.72] } },
  son3: { base: "arjuna", bare: true, colours: { hair: [24, 0.3, 0.15], cloth: [38, 0.6, 0.76], sash: [14, 0.66, 0.5] } },
  // Mahabharata
  asleep: { base: "arjuna", bare: true, colours: { hair: [38, 0.08, 0.74], skin: [25, 0.5, 0.8], cloth: [42, 0.1, 0.86], sash: [22, 0.45, 0.32] }, extra: (pose) => pose === "side" ? <><ellipse cx={174} cy={97} rx={15} ry={9} fill="#cc9166" /><path d="M160 97 Q174 105 188 96" fill="none" stroke={INK} strokeWidth={3.4} strokeLinecap="round" /></> : null },
  student: { base: "rama", colours: { skin: BROWN, cloth: [16, 0.74, 0.6] }, plate: true, cap: "knot", hair: "#2b1c17", shine: "#6a4a3a" },
  rest: { base: "rama", colours: { skin: BROWN, cloth: [16, 0.74, 0.6] }, plate: true, bow: true, cap: "knot", hair: "#2b1c17", shine: "#6a4a3a", extra: (pose) => pose === "side" ? <><ellipse cx={202} cy={126} rx={12} ry={8} fill="#b87b52" /><path d="M190 127 Q202 134 213 126" fill="none" stroke={INK} strokeWidth={3.2} strokeLinecap="round" /></> : null },
  karna: { base: "rama", colours: { skin: BROWN, cloth: [12, 0.78, 0.6] }, plate: true },
  karna2: { base: "rama", colours: { skin: BROWN, cloth: [12, 0.78, 0.6] } },
  parashurama: { base: "arjuna", colours: { hair: [38, 0.08, 0.74], skin: [25, 0.5, 0.8], cloth: [42, 0.1, 0.86], sash: [22, 0.45, 0.32] } },
  drona: { base: "yudhishthira", colours: { hair: [40, 0.05, 0.93], cloth: [42, 0.08, 0.86], sash: [40, 0.1, 0.72] } },
  brahmin: { base: "sahadeva", colours: { hair: [40, 0.05, 0.92], cloth: [42, 0.07, 0.88], sash: [42, 0.1, 0.78] } },
  surya: { base: "dharma", colours: { cloth: [24, 0.78, 0.96], skin: [38, 0.6, 0.98], hair: [20, 0.7, 0.4] } },
  kunti: { base: "dharma", colours: { cloth: [40, 0.05, 0.95], skin: [25, 0.44, 0.86], hair: [30, 0.05, 0.6] }, blouse: [40, 0.08, 0.8], cap: "veil", hair: "#a9a6a2", veil: ["#f4efe2", "#d3a548"] },
  youngkunti: { base: "dharma", colours: { cloth: [336, 0.4, 0.86], skin: [26, 0.44, 0.9], hair: [250, 0.3, 0.16] }, blouse: [276, 0.4, 0.46], cap: "loose", hair: "#1c1925", shine: "#474360" },
  gandhari: { base: "dharma", colours: { cloth: [312, 0.42, 0.4], skin: [27, 0.36, 0.86], hair: [30, 0.05, 0.6] }, blouse: [312, 0.4, 0.22], cap: "veil", hair: "#b5b1ad", veil: ["#5c3557", "#b8975c"], extra: (pose) => pose === "back" ? null : <Fold e={EYES[pose.startsWith("face") ? "face" : pose]} c="#ece5d6" /> },
  krishna: { base: "rama", colours: { skin: [218, 0.5, 0.66], cloth: [44, 0.82, 0.95], gold: [36, 0.72, 0.84] }, bow: true, mark: true, extra: (pose) => <Feather pose={pose} /> },
  arjuna2: { base: "arjuna", archer: true, colours: { hair: [24, 0.3, 0.15], cloth: [212, 0.5, 0.62], sash: [40, 0.7, 0.72] } },
  bhima2: { base: "bhima", colours: { hair: [24, 0.3, 0.15], cloth: [180, 0.55, 0.42], sash: [40, 0.62, 0.66] } },
  yudhishthira2: { base: "yudhishthira", colours: { hair: [24, 0.3, 0.17], cloth: [42, 0.16, 0.84], sash: [352, 0.62, 0.5] } },
  nakula2: { base: "nakula", colours: { hair: [24, 0.3, 0.15], cloth: [262, 0.36, 0.56], sash: [40, 0.6, 0.66] } },
  sahadeva2: { base: "sahadeva", colours: { hair: [24, 0.3, 0.15], cloth: [150, 0.36, 0.46], sash: [40, 0.6, 0.66] } },
  draupadi2: { base: "draupadi", bare: true, colours: { hair: [250, 0.25, 0.15], sash: [346, 0.72, 0.6] } },
  queen: { base: "dharma", colours: { cloth: [346, 0.74, 0.66], skin: [20, 0.5, 0.56], hair: [250, 0.3, 0.16] }, blouse: [350, 0.7, 0.38], cap: "loose", hair: "#1c1925", shine: "#474360" },
  ashwatthama: { base: "sahadeva", colours: { hair: [24, 0.3, 0.13], skin: [24, 0.44, 0.8], cloth: [84, 0.26, 0.34], sash: [20, 0.5, 0.26] }, extra: (pose) => <Jewel pose={pose} /> },
  ashwatthama2: { base: "sahadeva", colours: { hair: [24, 0.3, 0.13], skin: [24, 0.44, 0.8], cloth: [84, 0.26, 0.34], sash: [20, 0.5, 0.26] } },
  ghatotkacha: { base: "bhima", colours: { hair: [100, 0.42, 0.22], skin: [208, 0.4, 0.62], cloth: [20, 0.5, 0.3], sash: [2, 0.72, 0.5] }, extra: (pose) => <Tusks pose={pose} /> },
};

const Lotus: React.FC<{ pose: string }> = ({ pose }) => {
  const at = head("dharma", pose); if (!at) return null; const k = at.w / 95, side = at.kind === "side" ? -0.62 : at.kind === "back" ? 0.7 : 0.86;
  return <>{[[side, 0.62, 1], [side + 0.12, 0.98, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${at.cx + x * at.w} ${at.top + y * at.w}) scale(${s * k * 1.15}) rotate(${i * 30 - 10})`} stroke={INK} strokeWidth={3.4} strokeLinejoin="round">{[-66, 66, -34, 34, 0].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 8 C-17 -6 -13 -28 0 -38 C13 -28 17 -6 0 8 Z" fill={Math.abs(r) > 50 ? "#e58aa6" : "#f7bccb"} />)}<circle cy={3} r={6} fill="#ffd66b" strokeWidth={2.5} /></g>)}</>;
};
const Feather: React.FC<{ pose: string }> = ({ pose }) => {
  const at = head("rama", pose); if (!at) return null; const k = at.w / 95, x = at.kind === "side" ? 0.2 : at.kind === "back" ? 0 : at.kind === "turn" ? 0.5 : 0.42;
  return <g transform={`translate(${at.cx + x * at.w} ${at.top + 24 * k}) scale(${k}) rotate(${at.kind === "side" ? -14 : 18})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M0 30 V-20" stroke="#5b7a3a" strokeWidth={6} /><path d="M0 -14 C-34 -30 -36 -78 0 -104 C36 -78 34 -30 0 -14 Z" fill="#3f9a5c" /><ellipse cy={-58} rx={18} ry={24} fill="#e0b13e" strokeWidth={2.5} /><ellipse cy={-55} rx={12} ry={16} fill="#2aa3b8" strokeWidth={2.5} /><ellipse cy={-52} rx={6.5} ry={9} fill="#22306e" strokeWidth={2} /></g>;
};
const Jewel: React.FC<{ pose: string }> = ({ pose }) => {
  const p = ({ front: [153, 72, 6.5], turn: [172, 74, 6.5], side: [186, 74, 6] } as Record<string, number[]>)[pose] ?? (pose.startsWith("face") ? [220, 118, 14] : null); if (!p) return null; const [x, y, r] = p;
  return <g><circle cx={x} cy={y} r={r * 3} fill="#9fe8ff" opacity={0.35} /><circle cx={x} cy={y} r={r * 1.8} fill="#d6f6ff" opacity={0.5} /><path d={`M${x} ${y - r * 1.3} L${x + r} ${y} L${x} ${y + r * 1.3} L${x - r} ${y} Z`} fill="#5fd3f0" stroke={INK} strokeWidth={r * 0.32} strokeLinejoin="round" /><path d={`M${x - r * 0.4} ${y - r * 0.2} L${x} ${y - r * 0.8}`} stroke="#fff" strokeWidth={r * 0.28} strokeLinecap="round" /></g>;
};
const Tusks: React.FC<{ pose: string }> = ({ pose }) => {
  const f = ({ front: [277, 140, 0.24], face1: [267, 262, 1], face2: [272, 268, 1], face3: [267, 270, 1], face4: [266, 264, 1] } as Record<string, number[]>)[pose]; if (!f) return null; const [x, y, k] = f;
  return <g transform={`translate(${x} ${y}) scale(${k})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">{[-1, 1].map((d) => <g key={d}><path d={`M${d * 40} 6 C${d * 46} -14 ${d * 44} -32 ${d * 36} -46 C${d * 30} -30 ${d * 24} -14 ${d * 22} 6 Z`} fill="#fff4d8" /><path d={`M${d * 20} 0 l${d * -4} 16 l${d * -7} -16 Z`} fill="#fff4d8" /></g>)}</g>;
};

// A bow in place of the staff, drawn behind the hand that holds it
const GRIP: Record<string, Record<string, number[]>> = { arjuna: { front: [382, 384], side: [298, 380], back: [382, 378], turn: [398, 380] }, nakula: { front: [334, 366], side: [302, 362], back: [342, 362], turn: [356, 366] } };
const Bow: React.FC<{ at: number[] }> = ({ at: [x, y] }) => {
  const limb = (d: number) => `M${x} ${y} C${x + 30} ${y + d * 90} ${x + 26} ${y + d * 190} ${x - 6} ${y + d * 262} C${x - 20} ${y + d * 296} ${x - 14} ${y + d * 318} ${x + 6} ${y + d * 322}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x - 10} ${y - 296} V${y + 296}`} stroke="#5a4a3a" strokeWidth={2.4} />{[INK, "#7a4726", "#b57a45"].map((c, i) => [-1, 1].map((d) => <path key={`${i}${d}`} d={limb(d)} stroke={c} strokeWidth={[17, 11, 3.4][i]} />))}{[-1, 1].flatMap((d) => [70, 150, 236].map((v) => <path key={`${d}${v}`} d={`M${x + (v < 200 ? 10 : -4) + (v === 150 ? 6 : 0)} ${y + d * v} h${v < 200 ? 16 : 18}`} stroke="#d9a441" strokeWidth={8} />))}</g>;
};

const toHsv = (r: number, g: number, b: number): HSV => { const M = Math.max(r, g, b), d = M - Math.min(r, g, b); return [d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0, M ? d / M : 0, M / 255]; };
const toRgb = ([h, s, v]: HSV) => [5, 3, 1].map((n) => { const k = (n + h / 60) % 6; return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))); });
const tint = (s: number, v: number, to: HSV, [s0, v0]: [number, number]): HSV => { const nv = v <= v0 ? (v / v0) * to[2] : to[2] + ((v - v0) / (1 - v0)) * Math.min(1 - to[2], 0.22 + 0.3 * (1 - to[2])) * Math.min(1, (1 - v0) * 4); return [to[0], Math.min(1, to[1] * (0.65 + 0.35 * Math.min(1.6, s / s0))), Math.min(1, nv)]; };

// What is left of an erased staff: any scrap that no longer touches the figure
const loose = (x: CanvasRenderingContext2D, w: number, h: number) => {
  const d = x.getImageData(0, 0, w, h), p = d.data, seen = new Uint8Array(w * h), parts: number[][] = [];
  for (let i = 0; i < w * h; i++) {
    if (seen[i] || p[i * 4 + 3] < 40) continue;
    const part = [i]; seen[i] = 1;
    for (let k = 0; k < part.length; k++) { const j = part[k], a = j % w; for (const n of [a ? j - 1 : -1, a < w - 1 ? j + 1 : -1, j - w, j + w]) if (n >= 0 && n < w * h && !seen[n] && p[n * 4 + 3] >= 40) { seen[n] = 1; part.push(n); } }
    parts.push(part);
  }
  const most = Math.max(0, ...parts.map((o) => o.length)), keep = new Uint8Array(w * h);
  for (const part of parts) if (part.length > most * 0.03) for (const i of part) keep[i] = 1;
  for (let i = 0; i < w * h; i++) if (!keep[i] && !(i % w && keep[i - 1]) && !(i % w < w - 1 && keep[i + 1]) && !keep[i - w] && !keep[i + w]) p[i * 4 + 3] = 0;
  x.putImageData(d, 0, 0);
};

const paint = (c: HTMLCanvasElement, img: HTMLImageElement, job: Job, look: Look) => {
  const { w, h } = job, x = c.getContext("2d", { willReadFrequently: true })!, shape = chest(look.base, job.pose);
  c.width = w; c.height = h; x.drawImage(img, 0, 0);
  let inside: Uint8ClampedArray | null = null;
  if (shape && (look.blouse || look.plate)) { const m = document.createElement("canvas"); m.width = w; m.height = h; const y = m.getContext("2d")!; y.fill(new Path2D(shape), "evenodd"); inside = y.getImageData(0, 0, w, h).data; }
  const d = x.getImageData(0, 0, w, h), p = d.data, face = job.pose.startsWith("face"), rules = PARTS[look.base].map((r) => ({ ...r, where: face ? r.face : r.body })), n = w * h, kind = new Int8Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    if (!p[4 * i + 3]) continue;
    const [H, S, V] = toHsv(p[4 * i], p[4 * i + 1], p[4 * i + 2]), fx = (i % w) / w, fy = Math.floor(i / w) / h;
    kind[i] = rules.findIndex(({ hsv: [h0, h1, s0, s1, v0, v1], where: a }) => H >= h0 && H <= h1 && S >= s0 && S <= s1 && V >= v0 && V <= v1 && (!a || (fy >= a[0] && fy <= a[1] && fx >= (a[2] ?? 0))));
  }
  for (const z of ZONES[look.base]?.[job.pose] ?? []) {
    const m = document.createElement("canvas"); m.width = w; m.height = h; const y = m.getContext("2d")!; y.fill(new Path2D(z.d)); const on = y.getImageData(0, 0, w, h).data, to = z.to === "wood" ? -1 : rules.findIndex((r) => r.part === z.to);
    for (let i = 0; i < n; i++) if (on[4 * i + 3] > 127 && kind[i] >= 0 && z.of.includes(rules[kind[i]].part)) kind[i] = to;
  }
  // Skin and cloth can share a tone, so each pixel of either goes with most of its neighbours.
  const size = face ? 5 : 4, sum = (part: Part) => { const t = new Int32Array((w + 1) * (h + 1)); for (let y = 0; y < h; y++) for (let r = 0, a = 0; a < w; a++) { const k = kind[y * w + a]; r += k >= 0 && rules[k].part === part ? 1 : 0; t[(y + 1) * (w + 1) + a + 1] = t[y * (w + 1) + a + 1] + r; } return (a: number, y: number) => { const x0 = Math.max(0, a - size), x1 = Math.min(w, a + size + 1), y0 = Math.max(0, y - size), y1 = Math.min(h, y + size + 1); return t[y1 * (w + 1) + x1] - t[y0 * (w + 1) + x1] - t[y1 * (w + 1) + x0] + t[y0 * (w + 1) + x0]; }; };
  const cloth = sum("cloth"), flesh = sum("skin"), metal = sum("gold"), at = head(look.base, job.pose);
  for (let i = 0; i < n; i++) {
    if (kind[i] < 0 && !at) continue;
    const a = i % w, y = Math.floor(i / w), q = 4 * i, [, S, V] = toHsv(p[q], p[q + 1], p[q + 2]);
    // the white mark on the forehead goes, except for Krishna
    if (at && at.kind !== "back" && look.colours.skin && !look.mark && S < 0.26 && V > 0.6 && Math.abs(a - at.cx - (at.kind === "turn" ? at.w * 0.4 : at.kind === "side" ? at.w * 0.92 : 0)) < at.w * 0.2 && y > at.line - 4 && y < at.line + at.w * 0.62) { [p[q], p[q + 1], p[q + 2]] = toRgb(look.colours.skin); continue; }
    const lips = look.colours.skin && !look.mark ? MOUTH[look.base]?.[job.pose] : undefined;
    if (lips && kind[i] < 0 && V > 0.3 && Math.abs(a - lips[0]) < lips[2] && Math.abs(y - lips[1]) < lips[3]) { [p[q], p[q + 1], p[q + 2]] = toRgb([10, 0.52, V * 0.92]); continue; }
    if (kind[i] < 0) continue;
    let r = rules[kind[i]];
    if (r.part === "skin" || r.part === "cloth") { const c = cloth(a, y), f = flesh(a, y), want = c > f * 1.15 ? "cloth" : f > c * 1.15 ? "skin" : r.part; if (want !== r.part) r = rules.find((o) => o.part === want) ?? r; }
    else if (r.part === "gold" && S < 0.52 && look.base === "dharma") { const g = metal(a, y) * 1.25, c = cloth(a, y), f = flesh(a, y); if (f > g && f >= c) r = rules.find((o) => o.part === "skin")!; else if (c > g * 1.4) r = rules.find((o) => o.part === "cloth")!; }
    const swap = inside && inside[q + 3] > 127 && (r.part === "skin" || (r.part === "gold" && S < 0.5 && !look.plate)) ? (look.plate ? ([37, 0.7, 0.84] as HSV) : look.blouse) : undefined, to = swap ?? look.colours[r.part];
    if (to) [p[q], p[q + 1], p[q + 2]] = toRgb(tint(S, V, to, swap ? rules.find((o) => o.part === "skin")!.mid : r.mid));
  }
  x.putImageData(d, 0, 0); x.globalCompositeOperation = "destination-out";
  if (look.cap && at) x.fill(new Path2D(crown(at)));
  if (look.archer || look.bare) for (const z of ZONES[look.base]?.[job.pose] ?? []) if (z.to === "wood") x.fill(new Path2D(z.d));
  if (look.bow) for (const b of BOW[job.pose] ?? []) x.fill(new Path2D(b));
  x.globalCompositeOperation = "source-over";
  if (look.bare) loose(x, c.width, c.height);
};

// The armour he was born in: a gold breastplate with ridges, on the recoloured chest
const Plate: React.FC<{ pose: string }> = ({ pose }) => {
  if (pose === "back") return null;
  const f = pose.startsWith("face"), [x, y, k] = f ? [228, 420, 1.85] : pose === "side" ? [164, 262, 0.7] : pose === "turn" ? [168, 262, 1] : [158, 262, 1];
  return f ? <g fill="none" stroke="#8a5418" strokeWidth={5} opacity={0.75} strokeLinecap="round"><path d="M22 436 C40 410 80 384 124 372 M44 442 C60 422 90 404 122 394 M392 398 C420 408 438 424 448 440" /></g>
    : <g transform={`translate(${x} ${y}) scale(${k} 1)`} fill="none" stroke="#8a5418" strokeWidth={2.6} strokeLinecap="round" opacity={0.8}><path d="M-84 -14 C-74 -30 -60 -36 -44 -40 M-88 2 C-76 -16 -60 -22 -42 -26 M-54 6 C-40 16 -20 16 -8 8 M-56 18 C-40 28 -22 28 -10 20 M-56 30 C-42 40 -28 40 -16 32" /></g>;
};

export const Wardrobe: React.FC<{ jobs: Job[] }> = ({ jobs }) => {
  const job = jobs[useCurrentFrame()], look = job ? LOOKS[job.name] : undefined, [handle] = useState(() => delayRender("wardrobe"));
  const ref = useCallback((c: HTMLCanvasElement | null) => {
    if (!c || !job) { if (!job) continueRender(handle); return; }
    const l = LOOKS[job.name], img = new Image(); img.onload = () => { paint(c, img, job, l); continueRender(handle); }; img.onerror = () => cancelRender(new Error(`missing ${l.base}-${job.pose}`)); img.src = staticFile(`cast/${l.base}-${job.pose}.png`);
  }, [handle, job]);
  if (!job || !look) return null;
  const at = head(look.base, job.pose);
  return (
    <AbsoluteFill><div style={{ position: "absolute", left: job.side, top: job.top, width: job.w, height: job.h }}>
      {look.archer && GRIP[look.base][job.pose] ? <svg width={620} height={960} style={{ position: "absolute", left: 0, top: 0 }}><Bow at={GRIP[look.base][job.pose]} /></svg> : null}
      <canvas ref={ref} key={`${job.name}${job.pose}`} style={{ position: "absolute", left: 0, top: 0 }} />
      <svg width={job.w} height={job.h} viewBox={`0 0 ${job.w} ${job.h}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {look.plate ? <Plate pose={job.pose} /> : null}
        {at && look.cap === "veil" ? <g clipPath={HAND[job.pose] ? "url(#hand)" : undefined}>{HAND[job.pose] ? <defs><clipPath id="hand"><path clipRule="evenodd" d={`M-50 -50 H700 V1000 H-50 Z ${HAND[job.pose]}`} /></clipPath></defs> : null}<Veil at={at} cloth={look.veil![0]} edge={look.veil![1]} hair={look.hair!} face={job.pose.startsWith("face")} /></g> : at && look.cap ? <Hair at={at} fill={look.hair!} shine={look.shine!} knot={look.cap === "knot"} /> : null}
        {look.extra?.(job.pose, look.base)}
      </svg>
    </div></AbsoluteFill>
  );
};
