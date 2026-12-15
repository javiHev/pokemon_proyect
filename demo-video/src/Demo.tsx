import React from "react";
import { AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, STEPS, T } from "./data";
import { mono, nunito, rubik } from "./fonts";
import { PhoneScreen } from "./phone/Phone";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

export type DemoProps = { aviso: boolean };

const Logo: React.FC<{ width: number }> = ({ width }) => (
  <Img src={staticFile("logo.png")} style={{ width, height: (width * 927) / 1697 }} />
);

const Phone: React.FC<{ t: number }> = ({ t }) => (
  <Interactive.Div
    name="Phone"
    style={{
      position: "absolute",
      left: 1300,
      top: 70,
      width: 465,
      height: 940,
      borderRadius: 64,
      background: "#05070F",
      padding: 14,
      boxShadow: "0 40px 80px rgba(0,0,0,0.45), inset 0 0 0 2px #2A3F86",
      opacity: interpolate(t, [T.phoneIn, T.phoneIn + 0.5, T.outro - 0.2, T.outro + 0.3], [0, 1, 1, 0], clamp),
      translate: interpolate(t, [T.phoneIn, T.phoneIn + 0.9], ["0px 120px", "0px 0px"], { ...clamp, easing: ease }),
    }}
  >
    <div style={{ position: "relative", width: 437, height: 912, borderRadius: 50, overflow: "hidden", background: "#152457" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 814, scale: "1.12", transformOrigin: "0 0" }}>
        <PhoneScreen t={t} />
      </div>
    </div>
  </Interactive.Div>
);

const StepPanel: React.FC<{ t: number }> = ({ t }) => {
  const idx = STEPS.reduce((acc, st, i) => (t >= st.from ? i : acc), -1);
  if (idx < 0) return null;
  const st = STEPS[idx];
  const local = t - st.from;
  const outro = interpolate(t, [T.outro, T.outro + 0.5], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 160, top: 150, width: 1000, opacity: outro }}>
      {/* progreso 1–5 */}
      <div style={{ display: "flex", gap: 14, marginBottom: 70 }}>
        {STEPS.map((x, i) => (
          <div
            key={x.n}
            style={{
              width: i === idx ? 90 : 46,
              height: 14,
              borderRadius: 7,
              background: i < idx ? "#3DDC6B" : i === idx ? "#FFCB05" : "rgba(255,255,255,0.18)",
            }}
          />
        ))}
      </div>

      <div
        key={st.n}
        style={{
          opacity: interpolate(local, [0, 0.45], [0, 1], clamp),
          translate: interpolate(local, [0, 0.6], ["0px 40px", "0px 0px"], { ...clamp, easing: ease }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 55,
              background: "#FFCB05",
              color: "#0C1638",
              fontFamily: rubik,
              fontWeight: 800,
              fontSize: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {st.n}
          </div>
          <div style={{ fontFamily: rubik, fontWeight: 800, fontSize: 92, color: "#fff", lineHeight: 1.05 }}>{st.title}</div>
        </div>
        <div style={{ fontFamily: nunito, fontSize: 46, color: "#CBD5F0", marginTop: 36, lineHeight: 1.3 }}>{st.sub}</div>

        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 34 }}>
          {st.calls.map((c) => {
            const p = t - c.at;
            if (p < 0) return null;
            return (
              <div
                key={c.req}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 12,
                  whiteSpace: "nowrap",
                  fontFamily: mono,
                  fontWeight: 500,
                  fontSize: 32,
                  opacity: interpolate(p, [0, 0.3], [0, 1], clamp),
                  translate: interpolate(p, [0, 0.4], ["-30px 0px", "0px 0px"], { ...clamp, easing: ease }),
                }}
              >
                <span style={{ background: "#1E3170", color: "#FFCB05", border: "1px solid rgba(255,255,255,0.12)", padding: "14px 22px", borderRadius: 12 }}>{c.req}</span>
                <span style={{ color: "#3DDC6B", paddingLeft: 22, opacity: interpolate(p, [0.45, 0.7], [0, 1], clamp) }}>→ {c.res}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Demo: React.FC<DemoProps> = ({ aviso }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 30% 20%, #2A3F86 0%, #152457 45%, #0C1638 100%)",
        opacity: interpolate(t, [T.end - 0.8, T.end], [1, 0], clamp),
      }}
    >
      {/* Intro */}
      <Interactive.Div
        name="Intro"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          opacity: interpolate(t, [0, 0.4, 2.3, 2.8], [0, 1, 1, 0], clamp),
          scale: interpolate(t, [0, 0.8], [0.9, 1], { ...clamp, easing: ease }),
        }}
      >
        <Logo width={760} />
        <div style={{ fontFamily: nunito, fontSize: 46, color: "#CBD5F0" }}>Una partida, de principio a fin</div>
      </Interactive.Div>

      <StepPanel t={t} />
      <Phone t={t} />

      {/* Cierre */}
      <Interactive.Div
        name="Outro"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          justifyContent: "center",
          display: "flex",
          alignItems: "center",
          gap: 40,
          opacity: interpolate(t, [T.outro + 0.3, T.outro + 0.9], [0, 1], clamp),
          translate: interpolate(t, [T.outro + 0.3, T.outro + 1], ["0px 30px", "0px 0px"], { ...clamp, easing: ease }),
        }}
      >
        <Logo width={380} />
        <div>
          <div style={{ fontFamily: rubik, fontWeight: 800, fontSize: 68, color: "#fff" }}>¡Medalla de Bosque Verde!</div>
          <div style={{ fontFamily: nunito, fontSize: 40, color: "#CBD5F0", marginTop: 10 }}>Cuenta → ruta → combate → captura → líder</div>
        </div>
      </Interactive.Div>

      {aviso ? (
        <div
          style={{
            position: "absolute",
            left: 160,
            bottom: 64,
            fontFamily: nunito,
            fontSize: 26,
            color: "rgba(255,255,255,0.45)",
            opacity: interpolate(t, [T.phoneIn, T.phoneIn + 0.5], [0, 1], clamp),
          }}
        >
          Recreación animada de la app · PS y daños calculados con el damageService del backend
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
