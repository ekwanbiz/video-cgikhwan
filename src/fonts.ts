import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

loadFont({
  family: "Jakarta",
  url: staticFile("fonts/plus-jakarta-sans-latin-500-normal.woff2"),
  weight: "500",
});
loadFont({
  family: "Jakarta",
  url: staticFile("fonts/plus-jakarta-sans-latin-800-normal.woff2"),
  weight: "800",
});

// Warna jenama cg.Ikhwan: hijau papan hitam + kuning kapur.
export const BOARD = "#1f3d33";
export const CHALK = "#f4efe1";
export const MARKER = "#f2b632";
