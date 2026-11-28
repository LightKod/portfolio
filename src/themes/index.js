/**
 * Selectable design styles ("skins"). Each skin's CSS lives in src/themes/<id>.css and is scoped
 * to :root[data-skin="<id>"], so only the active one applies. "classic" is the base index.css.
 *
 * - modes: true  -> skin has light + dark palettes, the header light/dark toggle is shown.
 * - fonts:       Google Fonts `family=` params loaded on demand when the skin is picked.
 */
export const skins = [
  { id: "classic", name: "Classic orange", group: "Current", modes: true, fonts: [] },
  { id: "synthwave", name: "Pixel synthwave", group: "Current", modes: true, fonts: ["Silkscreen:wght@400;700", "VT323"] },

  { id: "hud", name: "Game UI / HUD", group: "Game", fonts: ["Chakra+Petch:wght@500;700", "Share+Tech+Mono"] },
  { id: "nes", name: "8-bit / NES", group: "Game", fonts: ["Press+Start+2P", "Pixelify+Sans:wght@400;600"] },
  { id: "deepsea", name: "Deep sea", group: "Game", fonts: ["Unbounded:wght@500;700", "Manrope:wght@400;600"] },
  { id: "arcade", name: "Arcade CRT", group: "Game", fonts: ["Press+Start+2P", "VT323"] },

  { id: "bento", name: "Bento grid", group: "Modern", fonts: ["Inter+Tight:wght@400;600;800"] },
  { id: "brutalist", name: "Brutalist", group: "Modern", fonts: ["Archivo+Black", "Space+Mono:wght@400;700"] },
  { id: "swiss", name: "Swiss editorial", group: "Modern", fonts: ["Inter+Tight:wght@400;600;800"] },
  { id: "glass", name: "Glass / aurora", group: "Modern", fonts: ["Sora:wght@400;600;800"] },

  { id: "y2k", name: "Y2K chrome", group: "Mood", fonts: ["Michroma", "Syne:wght@400;700;800"] },
  { id: "sketch", name: "Sketchbook", group: "Mood", fonts: ["Caveat:wght@600;700", "Patrick+Hand"] },
  { id: "terminal", name: "Terminal", group: "Mood", fonts: ["JetBrains+Mono:wght@400;700"] },
  { id: "mono", name: "Minimal mono", group: "Mood", fonts: [] },
];

export const DEFAULT_SKIN = "synthwave";

export const findSkin = (id) => skins.find((s) => s.id === id) ?? skins.find((s) => s.id === DEFAULT_SKIN);

/** Adds the Google Fonts stylesheet for a skin once. */
export function loadSkinFonts(skin) {
  if (!skin.fonts.length) return;
  const id = `skin-fonts-${skin.id}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?${skin.fonts.map((f) => `family=${f}`).join("&")}&display=swap`;
  document.head.appendChild(link);
}
