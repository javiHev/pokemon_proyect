import React from "react";
import { Easing, Img, interpolate, staticFile } from "remotion";
import { MOVES, T, USER } from "../data";
import { SCENES, THEME, TYPE_COLORS, TYPE_LABELS, shadow, typeTextColor } from "../theme";
import {
  BattleSprite,
  HomeSprite,
  HpBar,
  PokeLogo,
  Pokeball,
  Spinner,
  StatusBar,
  Tap,
  TypeChip,
  cap,
  clamp,
  ease,
  typed,
} from "./ui";

const raised: React.CSSProperties = { borderBottom: "4px solid rgba(0,0,0,0.28)", boxSizing: "border-box" };
const card: React.CSSProperties = {
  background: THEME.card,
  border: `1px solid ${THEME.cardBorder}`,
  borderRadius: 20,
  padding: 16,
  display: "flex",
  flexDirection: "column",
  gap: 12,
  boxShadow: shadow,
};
const caret = (t: number) => (Math.floor(t * 2.2) % 2 === 0 ? "|" : " ");

// ───────────────────────────── Login / registro ─────────────────────────────

const Field: React.FC<{ t: number; label: string; value: string; secure?: boolean; focused: boolean }> = ({
  t,
  label,
  value,
  secure,
  focused,
}) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <div style={{ color: THEME.textSoft, fontSize: 13, fontWeight: 900 }}>{label}</div>
    <div
      style={{
        position: "relative",
        height: 52,
        background: THEME.cardRaised,
        borderRadius: 14,
        padding: "0 14px",
        border: `2px solid ${focused ? THEME.yellow : "rgba(255,255,255,0.12)"}`,
        display: "flex",
        alignItems: "center",
        fontSize: 16,
        color: "#fff",
        boxSizing: "border-box",
      }}
    >
      <span style={{ letterSpacing: secure ? 3 : 0 }}>{secure ? "•".repeat(value.length) : value}</span>
      {focused ? <span style={{ color: THEME.yellow, marginLeft: 1 }}>{caret(t)}</span> : null}
      {secure ? (
        <span style={{ position: "absolute", right: 18, color: THEME.yellow, fontSize: 14, fontWeight: 900 }}>Ver</span>
      ) : null}
    </div>
  </div>
);

export const LoginScreen: React.FC<{ t: number }> = ({ t }) => {
  const register = t >= T.tapRegTab + 0.1 && t < T.registered;
  const within = (r: readonly [number, number]) => t >= r[0] - 0.3 && t < r[1] + 0.3;
  const pass = "pikachu25";
  const loading = (t >= T.tapCreate + 0.1 && t < T.registered) || t >= T.tapLogin + 0.1;
  const tab = (label: string, active: boolean, at?: number) => (
    <Tap
      t={t}
      at={at}
      depth={1}
      style={{
        flex: 1,
        height: 44,
        borderRadius: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: active ? THEME.cardRaised : "transparent",
        color: active ? "#fff" : THEME.textSoft,
        fontSize: 15,
        fontWeight: active ? 900 : 700,
      }}
    >
      {label}
    </Tap>
  );
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${THEME.red}, #5E1406 50%, ${THEME.appBgDeep})`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <StatusBar />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ ...card, width: "100%", padding: 22, gap: 14, borderRadius: 24 }}>
          <Img src={staticFile("logo.png")} style={{ width: "100%", height: register ? 118 : 150, objectFit: "contain" }} />
          <div style={{ color: THEME.textSoft, fontSize: 15, textAlign: "center" }}>
            {register ? "Crea tu cuenta de entrenador" : "¡Bienvenido de nuevo, entrenador!"}
          </div>
          <div style={{ display: "flex", gap: 4, padding: 4, borderRadius: 14, background: THEME.appBgDeep }}>
            {tab("Entrar", !register)}
            {tab("Crear cuenta", register, T.tapRegTab)}
          </div>
          {register ? (
            <>
              <Field t={t} label="Nombre de entrenador" value={typed(t, USER.username, T.typeUser)} focused={within(T.typeUser)} />
              <Field t={t} label="Email" value={typed(t, USER.email, T.typeEmail)} focused={within(T.typeEmail)} />
              <Field t={t} label="Contraseña" value={typed(t, pass, T.typePass)} focused={within(T.typePass)} secure />
              <Field t={t} label="Confirmar contraseña" value={typed(t, pass, T.typeConfirm)} focused={within(T.typeConfirm)} secure />
            </>
          ) : (
            <>
              <Field t={t} label="Email" value={t >= T.registered ? USER.email : ""} focused={false} />
              <Field
                t={t}
                label="Contraseña"
                value={t >= T.registered ? typed(t, pass, T.typeLoginPass) : ""}
                focused={within(T.typeLoginPass)}
                secure
              />
            </>
          )}
          {t >= T.registered ? (
            <div style={{ color: THEME.hpGreen, fontSize: 14, fontWeight: 700, textAlign: "center" }}>¡Cuenta creada! Ya puedes entrar.</div>
          ) : null}
          {loading ? (
            <div style={{ height: 56, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Spinner t={t} />
            </div>
          ) : (
            <Tap
              t={t}
              at={register ? T.tapCreate : T.tapLogin}
              style={{
                ...raised,
                minHeight: 56,
                background: THEME.actionRed,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              {register ? "CREAR CUENTA" : "ENTRAR"}
            </Tap>
          )}
          <div style={{ color: THEME.textSoft, fontSize: 13, textAlign: "center" }}>Tu equipo y tu progreso se guardan en tu cuenta.</div>
        </div>
      </div>
    </div>
  );
};

// ───────────────────────────── Menú principal ─────────────────────────────

const ZONES = [
  { name: "Bosque Verde", leader: "Silvano" },
  { name: "Cueva Roca", leader: "Petra" },
];

const levelInfo = (level: number) => {
  const zoneIndex = Math.floor((level - 1) / 10);
  const checkpoint = zoneIndex * 10 + 1;
  const leaderLevel = checkpoint + 9;
  return {
    zoneIndex,
    zoneName: ZONES[zoneIndex].name,
    leaderName: `Líder ${ZONES[zoneIndex].leader}`,
    step: level - checkpoint + 1,
    checkpoint,
    leaderLevel,
    isLeader: level === leaderLevel,
    toLeader: leaderLevel - level,
  };
};

const MenuButton: React.FC<{ t: number; at?: number; label: string; hint: string; color: string }> = ({ t, at, label, hint, color }) => (
  <Tap
    t={t}
    at={at}
    style={{
      ...raised,
      minHeight: 58,
      borderRadius: 16,
      background: color,
      padding: "8px 16px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      color: "#fff",
    }}
  >
    <div style={{ fontSize: 17, fontWeight: 900 }}>{label}</div>
    <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.92, marginTop: 2 }}>{hint}</div>
  </Tap>
);

export const HomeScreen: React.FC<{
  t: number;
  level: number;
  team: string[];
  newMember?: { name: string; at: number };
  exploreAt?: number;
  leaderAt?: number;
  scroll?: number;
  enterAt?: number;
}> = ({ t, level, team, newMember, exploreAt, leaderAt, scroll = 0, enterAt }) => {
  const info = levelInfo(level);
  const scene = SCENES[info.zoneIndex];
  const progress = `${Math.round(((level - 1) / 100) * 100)}%`;
  const enter = enterAt === undefined ? 1 : interpolate(t, [enterAt, enterAt + 0.6], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", inset: 0, background: THEME.appBg, display: "flex", flexDirection: "column" }}>
      <StatusBar bg={THEME.appBg} />
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <div style={{ padding: "6px 14px 32px", display: "flex", flexDirection: "column", gap: 14, translate: `0px ${-scroll}px` }}>
          {/* Cabecera */}
          <div
            style={{
              background: `linear-gradient(135deg, ${THEME.red}, #8E1F0A)`,
              borderRadius: 22,
              padding: 18,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              boxShadow: shadow,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Pokeball size={40} />
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <PokeLogo size={28} />
                <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, fontWeight: 500 }}>Entrenador {USER.username}</div>
              </div>
            </div>
            <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 16, padding: "8px 16px", textAlign: "center" }}>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, fontWeight: 900, letterSpacing: 1.5 }}>NIVEL</div>
              <div style={{ color: "#fff", fontSize: 26, fontWeight: 900, scale: enterAt === undefined ? 1 : interpolate(t, [enterAt + 0.4, enterAt + 0.7, enterAt + 1.0], [1, 1.35, 1], clamp) }}>
                {level}
                <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>/100</span>
              </div>
            </div>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 5 }}>
              <div style={{ height: 8, borderRadius: 999, background: "rgba(0,0,0,0.3)", overflow: "hidden" }}>
                <div style={{ width: progress, height: "100%", borderRadius: 999, background: THEME.yellow }} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.92)", fontSize: 12, fontWeight: 700 }}>Aventura completada: {progress}</div>
            </div>
          </div>

          {/* Zona */}
          <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", border: `1px solid ${THEME.cardBorder}`, boxShadow: shadow }}>
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${scene.sky[0]}, ${scene.sky[1]})` }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(10,15,28,0.15), rgba(10,15,28,0.88))" }} />
            <div style={{ position: "relative", padding: "22px 16px 16px", display: "flex", flexDirection: "column", gap: 10, opacity: enter, translate: `0px ${(1 - enter) * 16}px` }}>
              <div style={{ alignSelf: "flex-start", background: "rgba(10,15,28,0.6)", borderRadius: 999, padding: "4px 10px", color: "#fff", fontSize: 11, fontWeight: 900, letterSpacing: 1 }}>
                ZONA {info.zoneIndex + 1} / 10
              </div>
              <div style={{ color: "#fff", fontSize: 28, fontWeight: 900, textShadow: "0 2px 6px rgba(0,0,0,0.45)" }}>{info.zoneName}</div>
              <div style={{ display: "flex", gap: 5, margin: "2px 0" }}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((step) => {
                  const done = step < info.step;
                  const current = step === info.step;
                  return (
                    <div
                      key={step}
                      style={{
                        flex: 1,
                        aspectRatio: "1",
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxSizing: "border-box",
                        background: current ? THEME.yellow : done ? "rgba(61,220,107,0.55)" : "rgba(255,255,255,0.14)",
                        border: step === 10 ? `2px solid ${THEME.gold}` : undefined,
                        scale: current ? `${1.12 + 0.06 * Math.sin(t * 5)}` : undefined,
                        color: done || current ? "#14181F" : "rgba(255,255,255,0.75)",
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {step === 10 ? "★" : step === 1 ? "⚑" : step}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.85)", fontSize: 11, fontWeight: 700 }}>
                <span>⚑ Punto de control</span>
                <span>Estás aquí: nivel {level}</span>
                <span>★ Líder</span>
              </div>
              <div style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>
                {info.isLeader ? `★ ¡El ${info.leaderName} te espera!` : `★ ${info.leaderName} en el nivel ${info.leaderLevel} · faltan ${info.toLeader}`}
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: "17px" }}>
                Si pierdes un combate vuelves al nivel {info.checkpoint}. Vence al líder para fijar el siguiente punto de control.
              </div>
            </div>
          </div>

          {/* Acciones */}
          <div style={card}>
            <div style={{ color: "#fff", fontSize: 19, fontWeight: 900 }}>¿Qué hacemos?</div>
            <MenuButton t={t} at={exploreAt} label="🌿  Explorar hierba alta" hint="Captura Pokémon para tu equipo" color={THEME.green} />
            <MenuButton
              t={t}
              at={leaderAt}
              label={info.isLeader ? "★  Retar al líder" : "⚔  Retar al jefe"}
              hint={info.isLeader ? "Gana para fijar el siguiente punto de control" : `Gana para pasar al nivel ${level + 1}`}
              color={THEME.actionRed}
            />
          </div>

          {/* Equipo */}
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "#fff", fontSize: 19, fontWeight: 900 }}>
                Equipo <span style={{ color: THEME.textMuted, fontSize: 15, fontWeight: 700 }}>{team.length}/6</span>
              </div>
              <div style={{ background: THEME.cardRaised, borderRadius: 999, padding: "9px 12px", color: "#fff", fontSize: 13, fontWeight: 900 }}>Ordenar</div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {Array.from({ length: 6 }, (_, i) => team[i] ?? null).map((name, i) => {
                const fresh = name && newMember?.name === name;
                const pop = fresh ? interpolate(t, [newMember.at, newMember.at + 0.5], [0.4, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }) : 1;
                return (
                  <div
                    key={name ?? `empty-${i}`}
                    style={{
                      width: 102,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      padding: "10px 6px",
                      borderRadius: 16,
                      boxSizing: "border-box",
                      background: name ? THEME.cardRaised : "transparent",
                      border: name
                        ? `2px solid ${i === 0 ? THEME.yellow : fresh ? THEME.hpGreen : "transparent"}`
                        : "2px dashed rgba(255,255,255,0.2)",
                      boxShadow: fresh ? `0 0 ${12 + 6 * Math.sin(t * 6)}px rgba(61,220,107,0.6)` : undefined,
                    }}
                  >
                    <div style={{ width: 76, height: 76, borderRadius: 38, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {name ? (
                        <div style={{ scale: `${pop}` }}>
                          <HomeSprite name={name} size={68} />
                        </div>
                      ) : (
                        <div style={{ color: THEME.textMuted, fontSize: 10, fontWeight: 700, textAlign: "center", padding: "0 6px" }}>Captura en la hierba</div>
                      )}
                    </div>
                    <div style={{ color: name ? "#fff" : THEME.textMuted, fontSize: 13, fontWeight: 900 }}>{name ? cap(name) : "Hueco libre"}</div>
                    {i === 0 && name ? (
                      <div style={{ background: THEME.yellow, borderRadius: 999, padding: "2px 8px", color: "#2A2100", fontSize: 10, fontWeight: 900 }}>SALE 1º</div>
                    ) : fresh ? (
                      <div style={{ background: THEME.hpGreen, borderRadius: 999, padding: "2px 8px", color: "#0C1638", fontSize: 10, fontWeight: 900 }}>¡NUEVO!</div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ alignSelf: "center", color: THEME.textSoft, fontSize: 14, fontWeight: 700, textDecoration: "underline", padding: 12 }}>Cerrar sesión</div>
        </div>
      </div>
    </div>
  );
};

// ───────────────────────────── Combate ─────────────────────────────

export type Mon = { name: string; hp: number; max: number; types: string[] };
export type Msg = { text: string; tag?: "strong" | "critical"; at: number };
export type Hit = { at: number; attacker: "player" | "enemy"; fire?: boolean };

export type BattleView = {
  location: string;
  badge: { label: string; color: string; dark?: boolean };
  scene: number;
  enemy: Mon;
  player: Mon;
  enemyTeam: number[] | null; // PS de cada Pokémon del jefe
  team: { name: string; hp: number; max: number }[];
  messages: Msg[];
  prompt: string | null;
  menu: "main" | "moves";
  isBoss: boolean;
  hits: Hit[];
  enemyFaintAt?: number;
  enemyEnterAt?: number;
  catchAt?: number;
  fightAt?: number;
  moveAt?: number;
  ballAt?: number;
  introAt: number;
  enemyHint?: boolean;
};

// Posiciones (en la arena de 362 × 300) de los sprites, para los efectos.
const ENEMY_C = { x: 282, y: 92 };
const PLAYER_C = { x: 80, y: 238 };

const StatusPanel: React.FC<{ mon: Mon; enemy?: boolean; balls: number[] | null }> = ({ mon, enemy, balls }) => (
  <div
    style={{
      background: THEME.panel,
      borderRadius: 14,
      padding: "6px 8px",
      border: "1px solid rgba(255,255,255,0.14)",
      borderLeft: `4px solid ${enemy ? THEME.red : THEME.blue}`,
      display: "flex",
      flexDirection: "column",
      gap: 4,
      boxShadow: shadow,
    }}
  >
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <div style={{ color: "#fff", fontSize: 13, fontWeight: 900 }}>{cap(mon.name)}</div>
      <div style={{ color: THEME.textSoft, fontSize: 11, fontWeight: 700 }}>Nv. 50</div>
    </div>
    <div style={{ display: "flex", gap: 4 }}>
      {mon.types.map((ty) => (
        <TypeChip key={ty} type={ty} />
      ))}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ background: THEME.yellow, borderRadius: 6, padding: "1px 5px", color: "#2A2100", fontSize: 10, fontWeight: 900 }}>PS</div>
      <HpBar hp={mon.hp} max={mon.max} />
      {enemy ? <div style={{ color: "#fff", fontSize: 11, fontWeight: 900, minWidth: 30, textAlign: "right" }}>{Math.round((mon.hp / mon.max) * 100)}%</div> : null}
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 12 }}>
      <div style={{ display: "flex", gap: 3 }}>
        {(balls ?? []).map((hp, i) => (
          <Pokeball key={i} size={12} style={{ opacity: hp <= 0 ? 0.25 : 1 }} />
        ))}
      </div>
      {!enemy ? (
        <div style={{ color: "#fff", fontSize: 11, fontWeight: 900 }}>
          {Math.round(mon.hp)} / {mon.max}
        </div>
      ) : null}
    </div>
  </div>
);

const ActionButton: React.FC<{ t: number; at?: number; label: string; icon: string; hint: string; color: string; dark?: boolean; off?: boolean }> = ({
  t,
  at,
  label,
  icon,
  hint,
  color,
  dark,
  off,
}) => (
  <Tap
    t={t}
    at={at}
    style={{
      ...raised,
      minHeight: 54,
      borderRadius: 16,
      background: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      padding: "0 10px",
      color: dark ? "#2A2100" : "#fff",
      opacity: off ? 0.38 : 1,
      boxShadow: shadow,
    }}
  >
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "45%", background: "rgba(255,255,255,0.16)" }} />
    <div style={{ fontSize: 18, fontWeight: 900 }}>{icon}</div>
    <div>
      <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: 1 }}>{label}</div>
      <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.92 }}>{hint}</div>
    </div>
  </Tap>
);

const MoveButton: React.FC<{ t: number; at?: number; move: (typeof MOVES)[number]; hint: boolean }> = ({ t, at, move, hint }) => (
  <Tap
    t={t}
    at={at}
    style={{
      ...raised,
      minHeight: 58,
      borderRadius: 14,
      background: TYPE_COLORS[move.type],
      padding: "8px 9px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 5,
      color: typeTextColor(move.type),
      boxShadow: shadow,
    }}
  >
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "45%", background: "rgba(255,255,255,0.16)" }} />
    <div style={{ fontSize: 13, fontWeight: 900 }}>{move.name}</div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "rgba(0,0,0,0.28)", borderRadius: 999, padding: "2px 7px", color: "#fff", fontSize: 10, fontWeight: 900, letterSpacing: 0.5 }}>
        {TYPE_LABELS[move.type].toUpperCase()}
      </div>
      <div style={{ fontSize: 11, fontWeight: 900 }}>POT {move.power}</div>
    </div>
    {hint ? (
      <div style={{ alignSelf: "flex-start", background: THEME.green, borderRadius: 6, padding: "1px 6px", color: "#fff", fontSize: 11, fontWeight: 900 }}>×2 Muy eficaz</div>
    ) : null}
  </Tap>
);

// Animación de cada sprite: embestida al atacar, parpadeo y temblor al recibir.
const spriteMotion = (t: number, side: "enemy" | "player", hits: Hit[]) => {
  let dx = 0;
  let dy = 0;
  let opacity = 1;
  for (const h of hits) {
    const p = t - h.at;
    if (h.attacker === side) {
      const k = interpolate(p, [0, 0.15, 0.35], [0, 1, 0], clamp);
      dx += (side === "player" ? 18 : -18) * k;
      dy += (side === "player" ? -10 : 10) * k;
    } else if (p >= 0.4 && p < 0.95) {
      dx += Math.sin((p - 0.4) * 60) * 6 * interpolate(p, [0.4, 0.95], [1, 0], clamp);
      opacity = Math.floor((p - 0.4) / 0.08) % 2 === 0 ? 0.2 : 1;
    }
  }
  return { dx, dy, opacity };
};

const FireEffect: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = t - at;
  if (p < 0 || p > 1) return null;
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => {
        const q = interpolate(p, [0.05 + i * 0.04, 0.45 + i * 0.04], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
        if (q <= 0 || q >= 1) return null;
        const x = PLAYER_C.x + (ENEMY_C.x - PLAYER_C.x) * q;
        const y = PLAYER_C.y + (ENEMY_C.y - PLAYER_C.y) * q - Math.sin(q * Math.PI) * 30;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 12,
              top: y - 12,
              width: 24 - i * 2,
              height: 24 - i * 2,
              borderRadius: "50%",
              background: "radial-gradient(circle, #FFF3B0 0%, #FFB020 45%, #E62829 100%)",
              boxShadow: "0 0 16px #FF7A1A",
            }}
          />
        );
      })}
      {p > 0.45 ? (
        <div
          style={{
            position: "absolute",
            left: ENEMY_C.x - 60,
            top: ENEMY_C.y - 60,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,240,160,0.95) 0%, rgba(255,140,30,0.75) 40%, rgba(230,40,41,0) 70%)",
            scale: `${interpolate(p, [0.45, 0.8], [0.3, 1.3], clamp)}`,
            opacity: interpolate(p, [0.45, 0.6, 1], [0, 1, 0], clamp),
          }}
        />
      ) : null}
    </>
  );
};

const ImpactEffect: React.FC<{ t: number; at: number; target: { x: number; y: number } }> = ({ t, at, target }) => {
  const p = t - at - 0.35;
  if (p < 0 || p > 0.4) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: target.x - 40,
        top: target.y - 40,
        width: 80,
        height: 80,
        borderRadius: "50%",
        border: "5px solid rgba(255,255,255,0.9)",
        scale: `${interpolate(p, [0, 0.4], [0.3, 1.2], clamp)}`,
        opacity: interpolate(p, [0, 0.4], [1, 0], clamp),
        boxSizing: "border-box",
      }}
    />
  );
};

// Captura: la Poké Ball vuela, absorbe al Pokémon, tiembla tres veces y se cierra.
const CatchAnim: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = t - at;
  if (p < 0) return null;
  const fly = interpolate(p, [0, 0.6], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const fall = interpolate(p, [0.9, 1.2], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const x = 40 + (ENEMY_C.x - 40) * fly;
  const y = 270 + (ENEMY_C.y - 20 - 270) * fly - Math.sin(fly * Math.PI) * 90 + fall * 60;
  let rot = fly * 720;
  for (const w of [1.6, 2.3, 3.0]) {
    const q = p - w;
    if (q >= 0 && q < 0.4) rot += Math.sin((q / 0.4) * Math.PI * 2) * 22;
  }
  const flash = interpolate(p, [0.6, 0.7, 0.95], [0, 0.9, 0], clamp);
  const done = p > 3.6;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: ENEMY_C.x - 60,
          top: ENEMY_C.y - 60,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 70%)",
          opacity: flash,
        }}
      />
      <div style={{ position: "absolute", left: x - 14, top: y - 14, rotate: `${rot}deg` }}>
        <Pokeball size={28} />
      </div>
      {done
        ? [0, 1, 2].map((i) => {
            const q = interpolate(p, [3.6, 4.2], [0, 1], clamp);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x - 8 + (i - 1) * 26 * q,
                  top: y - 30 - 14 * q + (i === 1 ? -8 : 0),
                  color: THEME.yellow,
                  fontSize: 18,
                  opacity: interpolate(q, [0, 0.2, 1], [0, 1, 0.6]),
                }}
              >
                ★
              </div>
            );
          })
        : null}
    </>
  );
};

const BattleIntro: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = t - at;
  if (p < 0 || p > 1.05) return null;
  const open = interpolate(p, [0.52, 1.0], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ flex: 1, background: "#05070F", margin: "-0.5px 0", translate: `${(i % 2 === 0 ? -1 : 1) * 1200 * open}px 0px` }} />
      ))}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          marginLeft: -32,
          marginTop: -32,
          rotate: `${interpolate(p, [0, 0.52], [0, 720], { ...clamp, easing: Easing.out(Easing.quad) })}deg`,
          opacity: interpolate(open, [0, 0.3], [1, 0], clamp),
        }}
      >
        <Pokeball size={64} />
      </div>
    </div>
  );
};

export const BattleScreen: React.FC<{ t: number; v: BattleView }> = ({ t, v }) => {
  const scene = SCENES[v.scene];
  const em = spriteMotion(t, "enemy", v.hits);
  const pm = spriteMotion(t, "player", v.hits);
  const faint = v.enemyFaintAt === undefined ? 0 : interpolate(t, [v.enemyFaintAt, v.enemyFaintAt + 0.5], [0, 1], clamp);
  const absorbed = v.catchAt === undefined ? 0 : interpolate(t, [v.catchAt + 0.6, v.catchAt + 0.9], [0, 1], clamp);
  const enter = v.enemyEnterAt === undefined ? 1 : interpolate(t, [v.enemyEnterAt, v.enemyEnterAt + 0.4], [0, 1], { ...clamp, easing: ease });
  const alive = v.team.filter((m) => m.hp > 0).length;
  const shown = v.messages.filter((m) => t >= m.at);
  return (
    <div style={{ position: "absolute", inset: 0, background: THEME.appBg, display: "flex", flexDirection: "column" }}>
      <StatusBar bg={THEME.appBg} />
      <div style={{ padding: "6px 14px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Barra superior */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ background: THEME.card, border: `1px solid ${THEME.cardBorder}`, borderRadius: 999, padding: "7px 14px", color: "#fff", fontSize: 14, fontWeight: 900 }}>
            {v.location}
          </div>
          <div style={{ background: v.badge.color, borderRadius: 999, padding: "6px 12px", color: v.badge.dark ? "#2A2100" : "#fff", fontSize: 12, fontWeight: 900, letterSpacing: 1 }}>
            {v.badge.label}
          </div>
        </div>

        {/* Arena */}
        <div style={{ position: "relative", height: 300, borderRadius: 22, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)", boxShadow: shadow }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "58%", background: `linear-gradient(${scene.sky[0]}, ${scene.sky[1]})` }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "42%", background: `linear-gradient(${scene.ground[0]}, ${scene.ground[1]})` }} />

          <div style={{ position: "absolute", top: 14, left: 14, width: 166, zIndex: 3 }}>
            <StatusPanel mon={v.enemy} enemy balls={v.enemyTeam} />
          </div>

          {/* Rival */}
          <div style={{ position: "absolute", top: 36, right: 25, width: 110, height: 110, zIndex: 2 }}>
            <div style={{ position: "absolute", bottom: 2, left: 2, width: 106, height: 20, borderRadius: 999, background: scene.platform, borderBottom: `4px solid ${scene.rim}`, boxSizing: "border-box" }} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                translate: `${em.dx + (1 - enter) * 120}px ${em.dy + faint * 40}px`,
                opacity: em.opacity * (1 - faint) * (1 - absorbed),
                scale: `${1 - absorbed * 0.8}`,
              }}
            >
              <BattleSprite name={v.enemy.name} side="enemy" box={110} />
            </div>
          </div>

          {/* Jugador */}
          <div style={{ position: "absolute", bottom: 2, left: 18, width: 110, height: 110, zIndex: 2 }}>
            <div style={{ position: "absolute", bottom: 2, left: -5, width: 121, height: 20, borderRadius: 999, background: scene.platform, borderBottom: `4px solid ${scene.rim}`, boxSizing: "border-box" }} />
            <div style={{ position: "absolute", inset: 0, translate: `${pm.dx}px ${pm.dy}px`, opacity: pm.opacity }}>
              <BattleSprite name={v.player.name} side="player" box={110} />
            </div>
          </div>

          <div style={{ position: "absolute", right: 14, bottom: 14, width: 166, zIndex: 3 }}>
            <StatusPanel mon={v.player} balls={v.team.map((m) => m.hp)} />
          </div>

          <div style={{ position: "absolute", inset: 0, zIndex: 4 }}>
            {v.hits.map((h) =>
              h.fire ? (
                <FireEffect key={h.at} t={t} at={h.at} />
              ) : (
                <ImpactEffect key={h.at} t={t} at={h.at} target={h.attacker === "player" ? ENEMY_C : PLAYER_C} />
              ),
            )}
            {v.catchAt !== undefined ? <CatchAnim t={t} at={v.catchAt} /> : null}
          </div>
          <BattleIntro t={t} at={v.introAt} />
        </div>

        {/* Mensajes */}
        <div
          style={{
            minHeight: 72,
            background: THEME.card,
            border: `1px solid ${THEME.cardBorder}`,
            borderRadius: 18,
            padding: "10px 14px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            boxShadow: shadow,
            boxSizing: "border-box",
          }}
        >
          {shown.map((m) => (
            <div key={m.text} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, opacity: interpolate(t, [m.at, m.at + 0.2], [0, 1], clamp) }}>
              <span style={{ color: "#fff", fontSize: 15, lineHeight: "21px", fontWeight: 500 }}>{m.text}</span>
              {m.tag === "strong" ? (
                <span style={{ background: THEME.green, borderRadius: 999, padding: "2px 8px", color: "#fff", fontSize: 12, fontWeight: 900 }}>¡Muy eficaz!</span>
              ) : null}
            </div>
          ))}
          {v.prompt ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 2 }}>
              <span style={{ color: THEME.yellow, fontSize: 14, fontWeight: 900 }}>{v.prompt}</span>
              {v.menu === "moves" ? (
                <div style={{ minHeight: 40, padding: "0 14px", borderRadius: 12, background: THEME.cardRaised, border: `1px solid ${THEME.cardBorder}`, display: "flex", alignItems: "center", color: "#fff", fontSize: 15, fontWeight: 900 }}>
                  ‹ Volver
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Menú */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {v.menu === "main" ? (
            <>
              <ActionButton t={t} at={v.fightAt} label="LUCHAR" icon="⚔" hint="4 movimientos" color={THEME.actionRed} />
              <ActionButton t={t} label="POKÉMON" icon="◓" hint={`${alive} de ${v.team.length} en pie`} color={THEME.green} />
              <ActionButton
                t={t}
                at={v.ballAt}
                label="POKÉ BALL"
                icon="●"
                hint={v.isBoss ? "No en jefes" : "Solo salvajes"}
                color={THEME.yellow}
                dark
                off={v.isBoss}
              />
              <ActionButton t={t} label="HUIR" icon="➜" hint={v.isBoss ? "No puedes huir de un jefe" : "Vuelves al menú"} color={THEME.blue} off={v.isBoss} />
            </>
          ) : (
            MOVES.map((m, i) => <MoveButton key={m.name} t={t} at={i === 0 ? v.moveAt : undefined} move={m} hint={i === 0 && Boolean(v.enemyHint)} />)
          )}
        </div>

        {/* PS del equipo */}
        <div style={{ background: THEME.card, border: `1px solid ${THEME.cardBorder}`, borderRadius: 16, padding: "8px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ color: THEME.textSoft, fontSize: 12, fontWeight: 900, letterSpacing: 0.5 }}>
            TU EQUIPO · {alive} DE {v.team.length} EN PIE
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {Array.from({ length: 6 }, (_, i) => v.team[i] ?? null).map((m, i) => (
              <div key={m?.name ?? i} style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3, opacity: !m || m.hp <= 0 ? 0.4 : 1 }}>
                <div style={{ color: "#fff", fontSize: 10, fontWeight: 900, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m ? cap(m.name) : "Libre"}</div>
                <div style={{ display: "flex" }}>{m ? <HpBar hp={m.hp} max={m.max} height={5} /> : <HpBar hp={0} max={1} height={5} />}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ───────────────────────────── Victoria ─────────────────────────────

export const VictoryScreen: React.FC<{ t: number; at: number; continueAt: number }> = ({ t, at, continueAt }) => {
  const rewards = ["Medalla de Bosque Verde.", "Nivel 11 desbloqueado.", "¡Punto de control! Si pierdes, volverás al nivel 11."];
  const p = t - at;
  return (
    <div style={{ position: "absolute", inset: 0, background: THEME.appBg, display: "flex", flexDirection: "column" }}>
      <StatusBar bg={THEME.appBg} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div
          style={{
            width: "100%",
            background: THEME.card,
            border: `1px solid ${THEME.cardBorder}`,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: shadow,
            scale: `${interpolate(p, [0, 0.5], [0.9, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) })}`,
            opacity: interpolate(p, [0, 0.25], [0, 1], clamp),
          }}
        >
          <div
            style={{
              position: "relative",
              background: "linear-gradient(135deg, #F5C542, #C9841A)",
              padding: "28px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", right: -30, bottom: -40, opacity: 0.15, rotate: `${p * 20}deg` }}>
              <Pokeball size={140} />
            </div>
            <div style={{ fontSize: 46, scale: `${interpolate(p, [0.2, 0.6, 0.8], [0, 1.25, 1], clamp)}` }}>🏅</div>
            <div style={{ color: "rgba(42,33,0,0.8)", fontSize: 13, fontWeight: 900, letterSpacing: 2 }}>¡MEDALLA CONSEGUIDA!</div>
            <div style={{ color: "#2A2100", fontSize: 28, fontWeight: 900 }}>¡Nivel 10 superado!</div>
          </div>
          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {rewards.map((r, i) => (
              <div
                key={r}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: THEME.cardRaised,
                  borderRadius: 14,
                  padding: "10px 12px",
                  opacity: interpolate(p, [0.6 + i * 0.35, 0.9 + i * 0.35], [0, 1], clamp),
                  translate: `${interpolate(p, [0.6 + i * 0.35, 0.9 + i * 0.35], [-20, 0], { ...clamp, easing: ease })}px 0px`,
                }}
              >
                <Pokeball size={18} />
                <div style={{ flex: 1, color: "#fff", fontSize: 15, fontWeight: 500, lineHeight: "21px" }}>{r}</div>
              </div>
            ))}
            <Tap
              t={t}
              at={continueAt}
              style={{
                ...raised,
                minHeight: 56,
                marginTop: 6,
                background: THEME.red,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              Continuar
            </Tap>
          </div>
        </div>
      </div>
    </div>
  );
};
