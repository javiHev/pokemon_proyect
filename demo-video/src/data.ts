// Guion de la demo (versión nueva de PokéBattle). Tiempos en segundos.
// PS y daños calculados con pokebattle-backend/src/services (combatStatsService + damageService,
// @smogon/calc gen 9, nivel 50, IV 31, EV 0) tomando la tirada central:
//   Charmander 114 PS · Treecko 115 · Zigzagoon 113 · Swablu 120
//   Treecko  Quick Attack → Charmander: 18  (prioridad +1)
//   Charmander Flame Charge → Treecko: 80 (×2, STAB) · → Zigzagoon: 37 · → Swablu: 28
//   Zigzagoon Tackle → Charmander: 19
// Nivel 10 (Bosque Verde 10): salvajes rattata, spearow, surskit, treecko (poco común), teddiursa;
// Líder Silvano: zigzagoon, combee, hoothoot, jigglypuff, doduo, swablu (levelGenerator).
// Los movimientos de Charmander son una aproximación: el backend los elige con el learnset de PokeAPI.

export const FPS = 30;

export const USER = { username: "ash", email: "ash@pokebattle.dev" };

export const MOVES = [
  { name: "Flame Charge", type: "fire", power: 50 },
  { name: "Dragon Breath", type: "dragon", power: 60 },
  { name: "Metal Claw", type: "steel", power: 50 },
  { name: "Scratch", type: "normal", power: 40 },
];

export const T = {
  phoneIn: 2.6,
  // 1 · Crear cuenta
  s1: 3.0,
  tapRegTab: 4.0,
  typeUser: [4.6, 5.2] as const,
  typeEmail: [5.5, 7.0] as const,
  typePass: [7.3, 7.9] as const,
  typeConfirm: [8.1, 8.7] as const,
  tapCreate: 9.2,
  registered: 10.1,
  typeLoginPass: [10.7, 11.3] as const,
  tapLogin: 11.9,
  ff1: [12.7, 14.5] as const,
  home1: 13.6,
  // 2 · Ruta de la zona
  s2: 14.3,
  tapExplore: 19.6,
  // 3 · Combate y eficacia
  battle1: 20.1,
  s3: 20.1,
  tapFight1: 23.0,
  tapMove1: 25.5,
  hitPlayer1: 26.0, // Quick Attack enemigo (prioridad)
  hitEnemy1: 27.3, // Flame Charge
  // 4 · Captura
  s4: 29.6,
  tapBall: 30.5,
  alertCatch: [34.6, 37.4] as const,
  home2: 37.7,
  scrollDown: 38.2,
  scrollUp: 40.4,
  // 5 · Líder y punto de control
  s5: 40.4,
  tapLeader: 41.6,
  battle2: 42.0,
  tapFight2: 44.6,
  tapMove2: 46.2,
  hitEnemy2: 46.7,
  hitPlayer2: 48.1,
  ff2: [49.6, 51.4] as const,
  tapFight3: 52.6,
  tapMove3: 53.8,
  hitEnemy3: 54.3,
  victory: 57.4,
  tapContinue: 61.8,
  home3: 62.2,
  outro: 65.4,
  end: 70.0,
};

export type Call = { at: number; req: string; res: string };
export type Step = { n: number; title: string; sub: string; from: number; calls: Call[] };

export const STEPS: Step[] = [
  {
    n: 1,
    title: "Crear cuenta",
    sub: "Contraseña con bcrypt; la sesión, con un token JWT.",
    from: T.s1,
    calls: [
      { at: T.tapCreate, req: "POST /api/users/register", res: "201 · contraseña con bcrypt" },
      { at: T.tapLogin, req: "POST /api/users/login", res: "200 · token JWT (24 h)" },
    ],
  },
  {
    n: 2,
    title: "Ruta de la zona",
    sub: "100 niveles en 10 zonas; el progreso se guarda en MongoDB.",
    from: T.s2,
    calls: [
      { at: T.s2 + 0.6, req: "GET /api/users/me", res: "levelProgress: 10 · Bosque Verde" },
      { at: T.tapExplore, req: "POST /api/battle/encounter", res: "treecko · poco común · 115 PS" },
    ],
  },
  {
    n: 3,
    title: "Combate y eficacia",
    sub: "El servidor resuelve cada turno con @smogon/calc.",
    from: T.s3,
    calls: [
      { at: T.tapMove1, req: "POST /api/battle/attack", res: "Quick Attack: prioridad +1, va primero" },
      { at: T.hitEnemy1, req: "Flame Charge → Planta", res: "×2 · STAB · 80 de daño" },
    ],
  },
  {
    n: 4,
    title: "Captura en la hierba",
    sub: "Cuantos menos PS le quedan, más fácil es capturarlo.",
    from: T.s4,
    calls: [
      { at: T.tapBall, req: "POST /api/battle/catch", res: "PS 30 % → 66 % de captura" },
      { at: T.alertCatch[0], req: "$push: { pokemonTeam }", res: "Treecko se une · equipo 4/6" },
    ],
  },
  {
    n: 5,
    title: "Líder y punto de control",
    sub: "Vencer al líder fija el siguiente punto de control.",
    from: T.s5,
    calls: [
      { at: T.tapMove2, req: "Velocidad 85 > 80", res: "Charmander ataca primero" },
      { at: T.hitEnemy3 + 1.2, req: "$inc: { levelProgress: 1 }", res: "nivel 11 · punto de control" },
    ],
  },
];
