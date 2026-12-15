import React from "react";
import { Easing, Img, interpolate, staticFile } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Pulsación: el botón se hunde y aparece el ripple de Android.
export const Btn: React.FC<{
  t: number;
  pressAt?: number;
  style: React.CSSProperties;
  children: React.ReactNode;
}> = ({ t, pressAt, style, children }) => {
  const p = pressAt === undefined ? -1 : t - pressAt;
  const active = p > -0.35 && p < 0.6;
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
        scale: active ? interpolate(p, [-0.15, 0, 0.25], [1, 0.95, 1], clamp) : 1,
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
              background: "rgba(255,255,255,0.45)",
              scale: interpolate(p, [0, 0.45], [0.05, 1], { ...clamp, easing: Easing.out(Easing.quad) }),
              opacity: interpolate(p, [0, 0.15, 0.6], [0, 1, 0], clamp),
            }}
          />
          {/* dedo: círculo que marca el toque */}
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
              background: "rgba(44,62,80,0.35)",
              border: "3px solid rgba(255,255,255,0.9)",
              opacity: interpolate(p, [-0.35, -0.2, 0.3, 0.5], [0, 1, 1, 0], clamp),
              scale: interpolate(p, [-0.35, 0, 0.2], [1.4, 0.85, 1], clamp),
            }}
          />
        </>
      ) : null}
    </div>
  );
};

export const Sprite: React.FC<{ name: string; size?: number }> = ({ name, size = 100 }) => (
  <Img src={staticFile(`sprites/${name}.png`)} style={{ width: size, height: size, objectFit: "contain" }} />
);

// Alert.alert de Android (diálogo nativo con un botón OK).
export const AlertDialog: React.FC<{
  t: number;
  range: readonly [number, number];
  title: string;
  body: string;
  font: string;
}> = ({ t, range, title, body, font }) => {
  const [a, b] = range;
  if (t < a || t > b + 0.3) return null;
  const opacity = interpolate(t, [a, a + 0.2, b, b + 0.25], [0, 1, 1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: 320,
          background: "#fff",
          borderRadius: 8,
          padding: "22px 24px 10px",
          fontFamily: font,
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
          scale: interpolate(t, [a, a + 0.25], [0.92, 1], { ...clamp, easing: Easing.out(Easing.cubic) }),
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 700, color: "#212121", marginBottom: 12 }}>{title}</div>
        <div style={{ fontSize: 16, color: "#555", lineHeight: 1.4, whiteSpace: "pre-line" }}>{body}</div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
          <Btn
            t={t}
            pressAt={b - 0.25}
            style={{ padding: "10px 14px", borderRadius: 4, color: "#00897b", fontWeight: 700, fontSize: 15 }}
          >
            OK
          </Btn>
        </div>
      </div>
    </div>
  );
};
