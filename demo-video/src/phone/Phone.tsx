import React from "react";
import { interpolate } from "remotion";
import { T } from "../data";
import { roboto } from "../fonts";
import { THEME } from "../theme";
import { BattleScreen, BattleView, HomeScreen, LoginScreen, Msg, VictoryScreen } from "./screens";
import { AlertDialog, FastForward, clamp, tween } from "./ui";

const TEAM = ["charmander", "bulbasaur", "squirtle"];
const TEAM4 = [...TEAM, "treecko"];
const MAX: Record<string, number> = { charmander: 114, bulbasaur: 120, squirtle: 119, treecko: 115 };

// Mensaje, menú y pregunta del turno según el momento.
const turnUi = (t: number, fightAt: number, moveAt: number, doneAt: number, name = "Charmander") => {
  if (t < fightAt + 0.15) return { menu: "main" as const, prompt: `¿Qué hará ${name}?` };
  if (t < moveAt + 0.15) return { menu: "moves" as const, prompt: "Elige un movimiento" };
  if (t < doneAt) return { menu: "main" as const, prompt: null };
  return { menu: "main" as const, prompt: `¿Qué hará ${name}?` };
};

// Combate salvaje: Treecko (poco común) en Bosque Verde 10.
const wild = (t: number): BattleView => {
  const turn = t >= T.tapMove1 + 0.2;
  const messages: Msg[] = turn
    ? [
        { text: "¡El TREECKO enemigo usa QUICK-ATTACK y hace 18 de daño!", at: T.hitPlayer1 },
        { text: "¡Tu CHARMANDER usa FLAME-CHARGE y hace 80 de daño!", tag: "strong", at: T.hitEnemy1 },
      ]
    : [{ text: "¡Un TREECKO salvaje ha aparecido en Bosque Verde 10!", at: T.battle1 + 0.8 }];
  const ui = turnUi(t, T.tapFight1, T.tapMove1, T.hitEnemy1 + 1.3);
  const charHp = tween(t, T.hitPlayer1 + 0.4, 114, 96);
  return {
    location: "Bosque Verde 10",
    badge: { label: "POCO COMÚN", color: "#2BB3A3" },
    scene: 0,
    enemy: { name: "treecko", hp: tween(t, T.hitEnemy1 + 0.45, 115, 35), max: 115, types: ["grass"] },
    player: { name: "charmander", hp: charHp, max: 114, types: ["fire"] },
    enemyTeam: null,
    team: [{ name: "charmander", hp: charHp, max: 114 }, { name: "bulbasaur", hp: 120, max: 120 }, { name: "squirtle", hp: 119, max: 119 }],
    messages,
    prompt: t >= T.battle1 + 0.8 && t < T.tapBall ? ui.prompt : null,
    menu: ui.menu,
    isBoss: false,
    hits: [
      { at: T.hitPlayer1, attacker: "enemy" },
      { at: T.hitEnemy1, attacker: "player", fire: true },
    ],
    introAt: T.battle1,
    fightAt: T.tapFight1,
    moveAt: T.tapMove1,
    ballAt: T.tapBall,
    catchAt: T.tapBall + 0.3,
    enemyHint: true,
  };
};

// Combate contra el Líder Silvano.
const leader = (t: number): BattleView => {
  const base = {
    location: "Bosque Verde 10",
    badge: { label: "LÍDER", color: THEME.gold, dark: true },
    scene: 0,
    isBoss: true,
    introAt: T.battle2,
  };
  const cut = (T.ff2[0] + T.ff2[1]) / 2;
  if (t < cut) {
    const turn = t >= T.tapMove2 + 0.2;
    const zig = tween(t, T.hitEnemy2 + 0.45, 113, 76);
    const char = tween(t, T.hitPlayer2 + 0.4, 114, 95);
    const ui = turnUi(t, T.tapFight2, T.tapMove2, T.hitPlayer2 + 1.0);
    return {
      ...base,
      enemy: { name: "zigzagoon", hp: zig, max: 113, types: ["normal"] },
      player: { name: "charmander", hp: char, max: 114, types: ["fire"] },
      enemyTeam: [zig, 105, 135, 190, 110, 120],
      team: TEAM4.map((n) => ({ name: n, hp: n === "charmander" ? char : MAX[n], max: MAX[n] })),
      messages: turn
        ? [
            { text: "¡Tu CHARMANDER usa FLAME-CHARGE y hace 37 de daño!", at: T.hitEnemy2 },
            { text: "¡El ZIGZAGOON enemigo usa TACKLE y hace 19 de daño!", at: T.hitPlayer2 },
          ]
        : [{ text: "¡El Líder Silvano de Bosque Verde te desafía! Si le ganas, alcanzarás un punto de control.", at: T.battle2 + 0.8 }],
      prompt: t >= T.battle2 + 0.8 ? ui.prompt : null,
      menu: ui.menu,
      hits: [
        { at: T.hitEnemy2, attacker: "player", fire: true },
        { at: T.hitPlayer2, attacker: "enemy" },
      ],
      fightAt: T.tapFight2,
      moveAt: T.tapMove2,
    };
  }
  const turn = t >= T.tapMove3 + 0.2;
  const swablu = tween(t, T.hitEnemy3 + 0.45, 26, 0);
  const hp: Record<string, number> = { charmander: 31, bulbasaur: 0, squirtle: 47, treecko: 0 };
  const ui = turnUi(t, T.tapFight3, T.tapMove3, 999);
  return {
    ...base,
    enemy: { name: "swablu", hp: swablu, max: 120, types: ["normal", "flying"] },
    player: { name: "charmander", hp: 31, max: 114, types: ["fire"] },
    enemyTeam: [0, 0, 0, 0, 0, swablu],
    team: TEAM4.map((n) => ({ name: n, hp: hp[n], max: MAX[n] })),
    messages: turn
      ? [
          { text: "¡Tu CHARMANDER usa FLAME-CHARGE y hace 28 de daño!", at: T.hitEnemy3 },
          { text: "¡Has derrotado al Líder Silvano! ¡Punto de control alcanzado: nivel 11!", at: T.hitEnemy3 + 1.2 },
        ]
      : [{ text: "¡DODUO se ha debilitado! El rival saca a SWABLU.", at: 0 }],
    prompt: ui.prompt,
    menu: ui.menu,
    hits: [{ at: T.hitEnemy3, attacker: "player", fire: true }],
    enemyFaintAt: T.hitEnemy3 + 1.0,
    enemyEnterAt: cut,
    fightAt: T.tapFight3,
    moveAt: T.tapMove3,
  };
};

export const PhoneScreen: React.FC<{ t: number }> = ({ t }) => {
  let screen: React.ReactNode;
  if (t < T.home1) screen = <LoginScreen t={t} />;
  else if (t < T.battle1) screen = <HomeScreen t={t} level={10} team={TEAM} exploreAt={T.tapExplore} />;
  else if (t < T.home2) screen = <BattleScreen t={t} v={wild(t)} />;
  else if (t < T.battle2) {
    const scroll =
      interpolate(t, [T.scrollDown, T.scrollDown + 0.8], [0, 330], clamp) - interpolate(t, [T.scrollUp, T.scrollUp + 0.6], [0, 330], clamp);
    screen = (
      <HomeScreen t={t} level={10} team={TEAM4} newMember={{ name: "treecko", at: T.home2 + 0.6 }} leaderAt={T.tapLeader} scroll={scroll} />
    );
  } else if (t < T.victory) screen = <BattleScreen t={t} v={leader(t)} />;
  else if (t < T.home3) screen = <VictoryScreen t={t} at={T.victory} continueAt={T.tapContinue} />;
  else screen = <HomeScreen t={t} level={11} team={TEAM4} enterAt={T.home3} />;

  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: roboto, color: "#fff", overflow: "hidden", background: THEME.appBg }}>
      {screen}
      <AlertDialog t={t} range={T.alertCatch} title="¡Capturado! ⚾" body="¡TREECKO ha sido capturado y se ha unido a tu equipo!" />
      <FastForward t={t} range={T.ff1} text="Unos combates después: nivel 10" />
      <FastForward t={t} range={T.ff2} text="Último Pokémon del líder" />
    </div>
  );
};
