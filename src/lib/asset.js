/** Resolve a public asset path against Vite's base URL (handles legacy "/portfolio/" prefixes). */
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/portfolio\//, "").replace(/^\//, "")}`;

/** "Mobile Game - Platformer" -> { kind: "Mobile Game", genre: "Platformer" } */
export const splitSub = (sub) => {
  const [kind, ...rest] = sub.split(" - ");
  return { kind: kind.trim(), genre: rest.join(" - ").trim() };
};

export const isWeb = (project) => /^web/i.test(project.sub);

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
