import React from "react";
import { interpolate } from "remotion";
import { T } from "../data";
import { roboto } from "../fonts";
import { AlertDialog } from "./ui";
import { BattleScreen, BattleView, LevelWonScreen, LoginScreen, MenuScreen, Mon } from "./screens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const mon = (name: string, hp: number, max: number): Mon => ({ name, hp, max });

// Estados del combate salvaje (pidgey, Bosque Verde). Daños con la fórmula del backend.
const wild = (t: number): BattleView => {
  const base = {
    boss: false,
    level: 1,
    message: "¡Un PIDGEY salvaje ha aparecido en Bosque Verde!",
  };
  if (t < T.alert1[0])
    return { ...base, enemy: mon("pidgey", 40, 40), player: mon("pikachu", 35, 35), panel: null, team: [] };
  const team = [mon("pikachu", 14, 35), mon("charmander", 39, 39), mon("squirtle", 44, 44)];
  if (t < T.alert2[0])
    return {
      ...base,
      enemy: mon("pidgey", 14, 40),
      player: mon("pikachu", 14, 35),
      panel: t >= T.tapSwitch + 0.2 ? "voluntary" : null,
      team,
    };
  return { ...base, enemy: mon("pidgey", 14, 40), player: mon("charmander", 19, 39), panel: null, team };
};

// Combate contra el líder (onix y su equipo).
const boss = (t: number): BattleView => {
  const base = { boss: true, level: 1, message: "¡Atención! Te enfrentas al líder del nivel: ONIX" };
  const full = [mon("pikachu", 35, 35), mon("charmander", 39, 39), mon("squirtle", 44, 44)];
  if (t < T.alert4[0]) return { ...base, enemy: mon("onix", 35, 35), player: mon("pikachu", 35, 35), panel: null, team: full };
  if (t < T.alert5[0]) return { ...base, enemy: mon("onix", 27, 35), player: mon("pikachu", 14, 35), panel: null, team: full };
  const k = [mon("pikachu", 0, 35), mon("charmander", 39, 39), mon("squirtle", 44, 44)];
  if (t < T.alert6[0]) return { ...base, enemy: mon("onix", 19, 35), player: mon("pikachu", 0, 35), panel: "forced", team: k };
  if (t < T.alert7[0]) return { ...base, enemy: mon("onix", 19, 35), player: mon("squirtle", 44, 44), panel: null, team: k };
  if (t < T.ff2[1]) return { ...base, enemy: mon("golem", 80, 80), player: mon("squirtle", 16, 44), panel: null, team: k };
  // [PENDIENTE] estado real del último turno: depende del equipo de la cuenta de la demo.
  return { ...base, enemy: mon("kabutops", 9, 60), player: mon("charmander", 39, 39), panel: null, team: k };
};

const FastForward: React.FC<{ t: number; range: readonly [number, number]; text: string }> = ({ t, range, text }) => {
  const [a, b] = range;
  if (t < a || t > b) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(20,28,36,0.82)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        zIndex: 20,
        opacity: interpolate(t, [a, a + 0.2, b - 0.2, b], [0, 1, 1, 0], clamp),
      }}
    >
      <div style={{ fontSize: 64, translate: `${interpolate(t, [a, b], [-14, 14])}px 0px` }}>⏩</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 10 }}>{text}</div>
    </div>
  );
};

export const PhoneScreen: React.FC<{ t: number }> = ({ t }) => {
  let screen: React.ReactNode;
  if (t < T.menu1) screen = <LoginScreen t={t} email={T.typeEmail} pass={T.typePass} tapAt={T.tapLogin} />;
  else if (t < T.wild) screen = <MenuScreen t={t} level={1} exploreAt={T.tapExplore} />;
  else if (t < T.menu2)
    screen = (
      <BattleScreen
        t={t}
        v={wild(t)}
        attackAt={[T.tapAtk1, T.tapAtk2]}
        switchAt={T.tapSwitch}
        pickAt={{ name: "charmander", at: T.tapChar }}
      />
    );
  else if (t < T.boss) screen = <MenuScreen t={t} level={1} gymAt={T.tapGym} />;
  else if (t < T.levelWon)
    screen = (
      <BattleScreen
        t={t}
        v={boss(t)}
        attackAt={[T.tapAtk3, T.tapAtk4, T.tapAtkFinal]}
        pickAt={{ name: "squirtle", at: T.tapSquirtle }}
      />
    );
  else if (t < T.menu3) screen = <LevelWonScreen t={t} backAt={T.tapBack} />;
  else screen = <MenuScreen t={t} level={2} />;

  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: roboto, color: "#000", overflow: "hidden" }}>
      {screen}
      <AlertDialog
        t={t}
        range={T.alert1}
        font={roboto}
        title="Resultado del turno"
        body={"¡Tu PIKACHU usa TACKLE y hace 26 de daño!\n¡El PIDGEY enemigo contraataca con TACKLE y hace 21 de daño!"}
      />
      <AlertDialog
        t={t}
        range={T.alert2}
        font={roboto}
        title="Cambio de Pokémon"
        body="¡CHARMANDER sal a combatir! El enemigo usa TACKLE y hace 20 de daño."
      />
      <AlertDialog t={t} range={T.alert3} font={roboto} title="Resultado del turno" body="¡Tu CHARMANDER usa TACKLE y hace 24 de daño!" />
      <AlertDialog
        t={t}
        range={T.alert4}
        font={roboto}
        title="Resultado del turno"
        body={"¡Tu PIKACHU usa TACKLE y hace 8 de daño!\n¡El ONIX enemigo contraataca con TACKLE y hace 21 de daño!"}
      />
      <AlertDialog
        t={t}
        range={T.alert5}
        font={roboto}
        title="¡Tu Pokémon se ha debilitado!"
        body={
          "¡Tu PIKACHU usa TACKLE y hace 8 de daño!\n¡El ONIX enemigo contraataca con TACKLE y hace 21 de daño!\n\nElige un Pokémon para continuar."
        }
      />
      <AlertDialog t={t} range={T.alert6} font={roboto} title="Cambio de Pokémon" body="¡SQUIRTLE sal a combatir!" />
      <FastForward t={t} range={T.ff1} text="2 turnos después" />
      <AlertDialog
        t={t}
        range={T.alert7}
        font={roboto}
        title="Resultado del turno"
        body={"¡Tu SQUIRTLE usa TACKLE y hace 7 de daño!\n¡ONIX se ha debilitado! El líder saca a GOLEM."}
      />
      <FastForward t={t} range={T.ff2} text="Último Pokémon del líder" />
      <AlertDialog
        t={t}
        range={T.alert8}
        font={roboto}
        title="Resultado del turno"
        body={"¡Tu CHARMANDER usa TACKLE y hace 10 de daño!\n¡Has derrotado a todos los Pokémon del líder! ¡Nivel desbloqueado!"}
      />
    </div>
  );
};
