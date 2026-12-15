// Guion de la demo. Todos los tiempos están en segundos.
// Los daños salen de la fórmula de battleController.js con stats base de PokeAPI:
//   Math.floor((22 * power * (atk / def)) / 50 + 2), TACKLE = 40
// [PENDIENTE] usuario, email y equipo de la cuenta real de la demo.

export const FPS = 30;
export const s = (sec: number) => Math.round(sec * FPS);

export const USER = { username: "ash", email: "ash@pokebattle.dev" };
export const TEAM = ["pikachu", "charmander", "squirtle"];

export const T = {
  intro: 0,
  phoneIn: 2.6,
  // 1 · Login
  login: 3,
  typeEmail: [3.8, 5.6] as const,
  typePass: [5.9, 7.0] as const,
  tapLogin: 7.6,
  menu1: 9.2,
  // 2 · Explorar
  tapExplore: 11.4,
  wild: 12.6,
  // 3 · Atacar y cambiar
  tapAtk1: 15.0,
  alert1: [15.7, 19.4] as const,
  tapSwitch: 20.3,
  tapChar: 22.0,
  alert2: [22.7, 26.0] as const,
  tapAtk2: 27.0,
  menu2: 27.7,
  alert3: [27.7, 30.6] as const,
  // 4 · Gimnasio
  tapGym: 31.8,
  boss: 33.0,
  tapAtk3: 35.4,
  alert4: [36.1, 39.4] as const,
  tapAtk4: 40.2,
  alert5: [40.9, 44.6] as const,
  tapSquirtle: 45.6,
  alert6: [46.3, 48.6] as const,
  ff1: [49.0, 50.6] as const,
  alert7: [50.6, 53.8] as const,
  ff2: [54.2, 55.8] as const,
  // 5 · Nivel superado
  tapAtkFinal: 56.4,
  levelWon: 57.1,
  alert8: [57.1, 60.2] as const,
  tapBack: 63.6,
  menu3: 64.3,
  outro: 67.0,
  end: 70.0,
};

export const STEPS = [
  {
    n: 1,
    title: "Login",
    sub: "La API devuelve un token JWT y la app lo guarda.",
    from: T.login,
    calls: [{ at: T.tapLogin, req: "POST /api/users/login", res: "200 · token (24 h)" }],
  },
  {
    n: 2,
    title: "Explorar",
    sub: "El servidor elige un salvaje del nivel actual.",
    from: T.menu1 + 0.6,
    calls: [
      { at: T.tapExplore, req: "POST /api/battle/encounter", res: "pidgey · Bosque Verde" },
      { at: T.tapExplore + 0.5, req: "POST /api/battle/start", res: "battleId + HP" },
    ],
  },
  {
    n: 3,
    title: "Atacar y cambiar",
    sub: "Cada turno lo resuelve el servidor.",
    from: T.tapAtk1 - 0.8,
    calls: [
      { at: T.tapAtk1, req: "POST /api/battle/attack", res: "daño 26 · contraataque 21" },
      { at: T.tapChar, req: "POST /api/battle/switch", res: "cambio voluntario: TACKLE 20" },
    ],
  },
  {
    n: 4,
    title: "Gimnasio: líder",
    sub: "Si cae uno, el líder saca el siguiente.",
    from: T.tapGym - 0.8,
    calls: [
      { at: T.tapGym, req: "POST /api/battle/encounter", res: "wantBoss · onix" },
      { at: T.alert5[0], req: "needsSwitch: true", res: "cambio obligatorio" },
    ],
  },
  {
    n: 5,
    title: "Nivel superado",
    sub: "levelProgress sube en MongoDB.",
    from: T.tapAtkFinal - 0.4,
    calls: [{ at: T.tapAtkFinal, req: "$inc: { levelProgress: 1 }", res: "nivel 2 desbloqueado" }],
  },
];
