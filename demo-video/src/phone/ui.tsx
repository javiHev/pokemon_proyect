import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import gifFrames from "./gifFrames.json";
import { roboto } from "../fonts";
import { THEME, TYPE_COLORS, TYPE_LABELS, hpColor, typeTextColor } from "../theme";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Tecla escrita letra a letra entre a y b.
export const typed = (t: number, text: string, [a, b]: readonly [number, number]) => {
  const n = Math.round(interpolate(t, [a, b], [0, text.length], clamp));
  return text.slice(0, n);
};

// Valor que cambia de `from` a `to` con una animación corta (barra de PS).
export const tween = (t: number, at: number, from: number, to: number, dur = 0.6) =>
  interpolate(t, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });

// Pulsación: el dedo aparece, el botón se hunde y sale el ripple.
export const Tap: React.FC<{
  t: number;
  at?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
  depth?: number;
}> = ({ t, at, style, children, depth = 2 }) => {
  const p = at === undefined ? -9 : t - at;
  const active = p > -0.4 && p < 0.7;
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        ...style,
        translate: active ? `0px ${interpolate(p, [-0.12, 0, 0.22], [0, depth, 0], clamp)}px` : undefined,
      }}
    >
      {children}
      {active ? (
        <>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 520,
              height: 520,
              marginLeft: -260,
              marginTop: -260,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.32)",
              scale: interpolate(p, [0, 0.45], [0.05, 1], { ...clamp, easing: Easing.out(Easing.quad) }),
              opacity: interpolate(p, [0, 0.12, 0.6], [0, 1, 0], clamp),
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 44,
              height: 44,
              marginLeft: -22,
              marginTop: -22,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.28)",
              border: "3px solid rgba(255,255,255,0.95)",
              boxShadow: "0 0 0 2px rgba(12,22,56,0.35)",
              opacity: interpolate(p, [-0.4, -0.22, 0.3, 0.5], [0, 1, 1, 0], clamp),
              scale: interpolate(p, [-0.4, 0, 0.2], [1.45, 0.85, 1], clamp),
              pointerEvents: "none",
            }}
          />
        </>
      ) : null}
    </div>
  );
};

export const Pokeball: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => {
  const border = Math.max(1, Math.round(size / 14));
  const band = Math.max(2, Math.round(size / 9));
  const button = Math.round(size * 0.36);
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: "50%",
        border: `${border}px solid #1E1E24`,
        background: "linear-gradient(#E3350D 50%, #FFFFFF 50%)",
        overflow: "hidden",
        boxSizing: "border-box",
        flexShrink: 0,
        ...style,
      }}
    >
      <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: band, marginTop: -band / 2, background: "#1E1E24" }} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: button,
          height: button,
          marginLeft: -button / 2,
          marginTop: -button / 2,
          borderRadius: "50%",
          background: "#fff",
          border: `${border}px solid #1E1E24`,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
};

// Texto del logo: relleno amarillo con contorno azul (components/PokeLogo.js).
export const PokeLogo: React.FC<{ size: number; text?: string }> = ({ size, text = "PokéBattle" }) => {
  const stroke = Math.max(2, Math.round(size / 11));
  const offsets = [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => [x, y])).filter(([x, y]) => x || y);
  const base: React.CSSProperties = { fontFamily: roboto, fontWeight: 900, fontSize: size, lineHeight: 1.2, letterSpacing: 0.5, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "relative" }}>
      <div style={{ ...base, position: "absolute", color: THEME.logoBlueDark, translate: `0px ${stroke * 1.6}px` }}>{text}</div>
      {offsets.map(([x, y]) => (
        <div key={`${x}${y}`} style={{ ...base, position: "absolute", color: THEME.logoBlue, translate: `${x * stroke}px ${y * stroke}px` }}>
          {text}
        </div>
      ))}
      <div style={{ ...base, position: "relative", color: THEME.yellow }}>{text}</div>
    </div>
  );
};

export const HpBar: React.FC<{ hp: number; max: number; height?: number }> = ({ hp, max, height = 9 }) => (
  <div style={{ flex: 1, height, background: THEME.hpTrack, borderRadius: 999, overflow: "hidden" }}>
    <div style={{ width: `${Math.max(0, (hp / max) * 100)}%`, height: "100%", borderRadius: 999, background: hpColor(hp, max) }} />
  </div>
);

export const TypeChip: React.FC<{ type: string }> = ({ type }) => (
  <div style={{ background: TYPE_COLORS[type], borderRadius: 999, padding: "1px 5px" }}>
    <div style={{ fontSize: 8, fontWeight: 900, letterSpacing: 0.4, color: typeTextColor(type) }}>{TYPE_LABELS[type].toUpperCase()}</div>
  </div>
);

// Sprites animados de Showdown, ya separados en PNG (public/frames) para que cada
// fotograma del vídeo sea determinista: AnimatedImage dejaba fotogramas sin pintar.
type GifInfo = { w: number; h: number; durs: number[] };
const GIFS = gifFrames as Record<string, GifInfo>;

const gifFrameAt = (info: GifInfo, ms: number) => {
  const total = info.durs.reduce((a, b) => a + b, 0);
  let rest = ms % total;
  for (let i = 0; i < info.durs.length; i++) {
    if (rest < info.durs[i]) return i;
    rest -= info.durs[i];
  }
  return 0;
};

// Sprite de combate con contain dentro de una caja cuadrada, en pixel art.
export const BattleSprite: React.FC<{ name: string; side: "enemy" | "player"; box: number }> = ({ name, side, box }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const key = `${side === "player" ? "ani-back" : "ani"}/${name}`;
  const info = GIFS[key];
  const k = Math.min(box / info.w, box / info.h);
  const i = gifFrameAt(info, (frame / fps) * 1000);
  return (
    <div style={{ width: box, height: box, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <Img
        src={staticFile(`frames/${key}/${i}.png`)}
        style={{ width: info.w * k, height: info.h * k, imageRendering: "pixelated" }}
      />
    </div>
  );
};

export const HomeSprite: React.FC<{ name: string; size: number }> = ({ name, size }) => (
  <Img src={staticFile(`home/${name}.png`)} style={{ width: size, height: size, objectFit: "contain" }} />
);

export const Spinner: React.FC<{ t: number; size?: number }> = ({ t, size = 36 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      border: `4px solid rgba(255,203,5,0.25)`,
      borderTopColor: THEME.yellow,
      rotate: `${t * 360 * 1.4}deg`,
      boxSizing: "border-box",
    }}
  />
);

// Barra de estado de Android.
export const StatusBar: React.FC<{ bg?: string }> = ({ bg = "transparent" }) => (
  <div
    style={{
      height: 26,
      padding: "0 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      color: "#fff",
      fontSize: 13,
      fontWeight: 500,
      background: bg,
      flexShrink: 0,
    }}
  >
    <span>10:24</span>
    <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
      <svg width="14" height="12" viewBox="0 0 14 12">
        <path d="M0 12 L14 0 L14 12 Z" fill="#fff" />
      </svg>
      <svg width="20" height="11" viewBox="0 0 20 11">
        <rect x="0.5" y="0.5" width="17" height="10" rx="2" fill="none" stroke="#fff" />
        <rect x="2" y="2" width="12" height="7" rx="1" fill="#fff" />
        <rect x="18" y="3.5" width="1.5" height="4" fill="#fff" />
      </svg>
    </span>
  </div>
);

// Alert.alert de Android (diálogo nativo).
export const AlertDialog: React.FC<{ t: number; range: readonly [number, number]; title: string; body: string }> = ({
  t,
  range,
  title,
  body,
}) => {
  const [a, b] = range;
  if (t < a || t > b + 0.3) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 30,
        opacity: interpolate(t, [a, a + 0.2, b, b + 0.25], [0, 1, 1, 0], clamp),
      }}
    >
      <div
        style={{
          width: 312,
          background: "#F4F1F8",
          borderRadius: 26,
          padding: "24px 24px 14px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          scale: interpolate(t, [a, a + 0.25], [0.92, 1], { ...clamp, easing: Easing.out(Easing.cubic) }),
        }}
      >
        <div style={{ fontSize: 22, color: "#1D1B20", marginBottom: 14 }}>{title}</div>
        <div style={{ fontSize: 15, color: "#49454F", lineHeight: 1.45 }}>{body}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
          <Tap t={t} at={b - 0.25} style={{ padding: "10px 14px", borderRadius: 20, color: "#6750A4", fontWeight: 500, fontSize: 15 }}>
            OK
          </Tap>
        </div>
      </div>
    </div>
  );
};

export const FastForward: React.FC<{ t: number; range: readonly [number, number]; text: string }> = ({ t, range, text }) => {
  const [a, b] = range;
  if (t < a || t > b) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(12,22,56,0.9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        zIndex: 40,
        opacity: interpolate(t, [a, a + 0.25, b - 0.25, b], [0, 1, 1, 0], clamp),
      }}
    >
      <div style={{ fontSize: 60, color: THEME.yellow, translate: `${interpolate(t, [a, b], [-14, 14])}px 0px` }}>⏩</div>
      <div style={{ fontSize: 22, fontWeight: 900, marginTop: 12 }}>{text}</div>
    </div>
  );
};
