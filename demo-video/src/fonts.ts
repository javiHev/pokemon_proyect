import { loadFont as loadRubik } from "@remotion/google-fonts/Rubik";
import { loadFont as loadNunito } from "@remotion/google-fonts/NunitoSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";

export const rubik = loadRubik("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;
export const nunito = loadNunito("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
export const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily;
// La app usa la fuente del sistema: en Android, Roboto.
export const roboto = loadRoboto("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
loadRoboto("italic", { weights: ["400"], subsets: ["latin"] });
