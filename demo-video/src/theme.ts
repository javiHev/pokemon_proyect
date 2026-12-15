// Paleta de pokemon-frontend/theme/modern.js (versión nueva de la app).
export const THEME = {
  appBg: "#152457",
  appBgDeep: "#0C1638",
  card: "#1E3170",
  cardRaised: "#2A3F86",
  cardBorder: "rgba(255, 255, 255, 0.12)",
  panel: "rgba(12, 22, 56, 0.86)",
  text: "#FFFFFF",
  textSoft: "#CBD5F0",
  textMuted: "#8C9BC9",
  red: "#E3350D",
  redDark: "#B0280A",
  actionRed: "#D12E0B",
  green: "#1B7F45",
  blue: "#3566CF",
  logoBlue: "#2A5BB8",
  logoBlueDark: "#1B3A7A",
  yellow: "#FFCB05",
  gold: "#F5C542",
  hpGreen: "#3DDC6B",
  hpYellow: "#F7C531",
  hpRed: "#F2453D",
  hpTrack: "rgba(255, 255, 255, 0.16)",
};

export const TYPE_COLORS: Record<string, string> = {
  normal: "#9FA19F",
  fire: "#E62829",
  water: "#2980EF",
  grass: "#3FA129",
  flying: "#81B9EF",
  poison: "#9141CB",
  dragon: "#5060E1",
  steel: "#60A1B8",
  bug: "#91A119",
  fairy: "#EF70EF",
};

export const TYPE_LABELS: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  grass: "Planta",
  flying: "Volador",
  poison: "Veneno",
  dragon: "Dragón",
  steel: "Acero",
  bug: "Bicho",
  fairy: "Hada",
};

const LIGHT_TYPES = new Set(["normal", "flying"]);
export const typeTextColor = (type: string) => (LIGHT_TYPES.has(type) ? "#14181F" : "#FFFFFF");

export const hpColor = (hp: number, max: number) => {
  const r = hp / max;
  if (r <= 0.2) return THEME.hpRed;
  if (r <= 0.5) return THEME.hpYellow;
  return THEME.hpGreen;
};

// getArenaScene(): Bosque Verde (zona 1) y Cueva Roca (zona 2).
export const SCENES = [
  { sky: ["#8FD3FF", "#D8F1FF"], ground: ["#8BD46A", "#4E9F3D"], platform: "#B6E58C", rim: "#5A9E44" },
  { sky: ["#6B5A4E", "#A88E78"], ground: ["#B99A72", "#7C6247"], platform: "#D4B98F", rim: "#8A6D4D" },
];

export const shadow = "0 6px 14px rgba(0,0,0,0.28)";
