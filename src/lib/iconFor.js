/** Map a link label ("Steam", "Github", "Demo"...) to an icon name. */
export function iconFor(label) {
  const name = label.toLowerCase();
  if (name.includes("résumé") || name.includes("resume")) return "resume";
  if (name.includes("github")) return "github";
  if (name.includes("linkedin")) return "linkedin";
  if (name.includes("steam")) return "steam";
  if (/trailer|demo|youtube/.test(name)) return "video";
  if (name.includes("google play")) return "play";
  if (name.includes("mail") || name.includes("contact")) return "mail";
  return "globe";
}
