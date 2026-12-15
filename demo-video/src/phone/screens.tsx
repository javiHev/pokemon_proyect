// Pantallas copiadas de pokemon-frontend/App.js (mismos estilos, textos y colores).
import React from "react";
import { Btn, Sprite } from "./ui";
import { USER } from "../data";

const container: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundColor: "#f5f5f5",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
};
const btnText: React.CSSProperties = { color: "#fff", fontSize: 16, fontWeight: 700 };
const input: React.CSSProperties = {
  width: "100%",
  height: 50,
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: "0 15px",
  marginBottom: 20,
  border: "1px solid #ddd",
  display: "flex",
  alignItems: "center",
  fontSize: 16,
};

const typed = (text: string, t: number, [a, b]: readonly [number, number]) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor(((t - a) / (b - a)) * text.length))));

export const LoginScreen: React.FC<{
  t: number;
  email: readonly [number, number];
  pass: readonly [number, number];
  tapAt: number;
}> = ({ t, email, pass, tapAt }) => {
  const e = typed(USER.email, t, email);
  const p = typed("••••••••", t, pass);
  const loading = t > tapAt + 0.25;
  const caret = Math.floor(t * 2) % 2 === 0;
  const focusEmail = t >= email[0] - 0.3 && t < pass[0] - 0.2;
  const focusPass = t >= pass[0] - 0.2 && t < tapAt;
  return (
    <div style={container}>
      <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 40, color: "#000" }}>PokéBattle TFG</div>
      <div style={{ ...input, borderColor: focusEmail ? "#ff5a5f" : "#ddd", color: e ? "#000" : "#999" }}>
        {e || "Email"}
        {focusEmail && caret ? <span style={{ color: "#ff5a5f" }}>|</span> : null}
      </div>
      <div style={{ ...input, borderColor: focusPass ? "#ff5a5f" : "#ddd", color: p ? "#000" : "#999" }}>
        {p || "Contraseña"}
        {focusPass && caret ? <span style={{ color: "#ff5a5f" }}>|</span> : null}
      </div>
      {loading ? (
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "4px solid rgba(255,90,95,0.25)",
            borderTopColor: "#ff5a5f",
            rotate: `${t * 360 * 1.4}deg`,
            margin: 7,
          }}
        />
      ) : (
        <Btn t={t} pressAt={tapAt} style={{ width: "100%", height: 50, backgroundColor: "#ff5a5f", borderRadius: 10 }}>
          <span style={{ ...btnText, fontSize: 18 }}>ENTRAR</span>
        </Btn>
      )}
    </div>
  );
};

export const MenuScreen: React.FC<{ t: number; level: number; exploreAt?: number; gymAt?: number }> = ({
  t,
  level,
  exploreAt,
  gymAt,
}) => (
  <div style={container}>
    <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>¡Hola, {USER.username}!</div>
    <div
      style={{
        width: "100%",
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 15,
        marginBottom: 30,
        boxShadow: "0 2px 4px rgba(0,0,0,0.18)",
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 5 }}>Estado del Entrenador</div>
      <div style={{ fontSize: 14 }}>Nivel de Progreso: {level}</div>
    </div>
    <Btn t={t} pressAt={exploreAt} style={{ width: "100%", height: 60, backgroundColor: "#4CAF50", borderRadius: 10, marginBottom: 15 }}>
      <span style={btnText}>EXPLORAR (Hierba Alta)</span>
    </Btn>
    <Btn t={t} pressAt={gymAt} style={{ width: "100%", height: 60, backgroundColor: "#2196F3", borderRadius: 10 }}>
      <span style={btnText}>GIMNASIO (Líder)</span>
    </Btn>
    <div style={{ marginTop: 20, color: "red", fontWeight: 700, fontSize: 14 }}>Cerrar Sesión</div>
  </div>
);

export type Mon = { name: string; hp: number; max: number };
export type BattleView = {
  boss: boolean;
  message: string;
  enemy: Mon;
  player: Mon;
  level: number;
  panel: null | "voluntary" | "forced";
  team: Mon[];
};

const zone: React.CSSProperties = {
  width: "100%",
  display: "flex",
  flexDirection: "row",
  backgroundColor: "rgba(255,255,255,0.85)",
  padding: 15,
  borderRadius: 12,
  alignItems: "center",
  justifyContent: "space-between",
};
const nameStyle: React.CSSProperties = { fontSize: 16, fontWeight: 700, color: "#333" };
const hpStyle: React.CSSProperties = { fontSize: 14, fontWeight: 700, color: "#e74c3c", marginTop: 3 };

export const BattleScreen: React.FC<{
  t: number;
  v: BattleView;
  attackAt?: number[];
  switchAt?: number;
  pickAt?: { name: string; at: number };
}> = ({ t, v, attackAt = [], switchAt, pickAt }) => {
  const atk = attackAt.filter((a) => a <= t + 0.4).pop();
  return (
    <div style={{ ...container, backgroundColor: v.boss ? "#2c3e50" : "#2ecc71" }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#fff", marginBottom: 5 }}>⚔️ MODO COMBATE ⚔️</div>
      <div style={{ color: "#fff", fontStyle: "italic", textAlign: "center", marginBottom: 30, fontSize: 14 }}>{v.message}</div>

      <div style={{ ...zone, marginBottom: 20 }}>
        <div style={{ flex: 1 }}>
          <div style={nameStyle}>👹 {v.enemy.name.toUpperCase()}</div>
          <div style={hpStyle}>
            HP: {v.enemy.hp} / {v.enemy.max}
          </div>
        </div>
        <Sprite name={v.enemy.name} />
      </div>

      <div style={{ ...zone, marginBottom: 40 }}>
        <Sprite name={v.player.name} />
        <div style={{ flex: 1 }}>
          <div style={nameStyle}>
            🛡️ {v.player.name.toUpperCase()} (Nivel {v.level})
          </div>
          <div style={hpStyle}>
            HP: {v.player.hp} / {v.player.max}
          </div>
        </div>
      </div>

      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
        <Btn t={t} pressAt={atk} style={{ width: "100%", height: 55, backgroundColor: "#e74c3c", borderRadius: 10 }}>
          <span style={btnText}>💥 ATACAR</span>
        </Btn>
        <Btn t={t} pressAt={switchAt} style={{ width: "100%", height: 50, backgroundColor: "#e67e22", borderRadius: 10 }}>
          <span style={btnText}>🔄 CAMBIAR</span>
        </Btn>
        <Btn t={t} style={{ width: "100%", height: 50, backgroundColor: "#7f8c8d", borderRadius: 10 }}>
          <span style={btnText}>🏃 HUIR</span>
        </Btn>
      </div>

      {v.panel ? (
        <div style={{ width: "100%", backgroundColor: "rgba(0,0,0,0.7)", borderRadius: 12, padding: 12, marginTop: 10 }}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>
            {v.panel === "forced" ? "¡Elige tu siguiente Pokémon!" : "Elige un Pokémon:"}
          </div>
          {v.team
            .filter((p) => p.name !== v.player.name)
            .map((p) => (
              <Btn
                key={p.name}
                t={t}
                pressAt={pickAt?.name === p.name ? pickAt.at : undefined}
                style={{
                  backgroundColor: p.hp <= 0 ? "#555" : "#2ecc71",
                  borderRadius: 8,
                  padding: 10,
                  marginBottom: 6,
                  justifyContent: "flex-start",
                }}
              >
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 13, whiteSpace: "pre" }}>
                  {p.name.toUpperCase()}  HP: {p.hp}/{p.max}
                  {p.hp <= 0 ? "  💀" : ""}
                </span>
              </Btn>
            ))}
          {v.panel === "voluntary" ? (
            <div style={{ backgroundColor: "#7f8c8d", borderRadius: 8, padding: 10, marginTop: 4, color: "#fff", fontWeight: 700, fontSize: 13 }}>
              Cancelar
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export const LevelWonScreen: React.FC<{ t: number; backAt: number }> = ({ t, backAt }) => (
  <div style={{ ...container, backgroundColor: "#27ae60" }}>
    <div style={{ fontSize: 60, marginBottom: 10 }}>🏅</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", textAlign: "center", marginBottom: 10 }}>¡NIVEL 1 SUPERADO!</div>
    <div style={{ fontSize: 16, color: "#fff", textAlign: "center", marginBottom: 40 }}>
      Has derrotado al líder del gimnasio
      <br />y desbloqueado el nivel 2.
    </div>
    <div style={{ fontSize: 40, marginBottom: 30 }}>⭐🎖️⭐</div>
    <Btn t={t} pressAt={backAt} style={{ width: "100%", height: 50, backgroundColor: "#1e8449", borderRadius: 10 }}>
      <span style={{ ...btnText, fontSize: 18 }}>Volver al menú</span>
    </Btn>
  </div>
);
