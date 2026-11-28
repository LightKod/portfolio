import { useEffect, useState } from "react";
import Icon from "./Icon";
import profile from "../data/profileData";
import { asset } from "../lib/asset";
import { skins, findSkin, loadSkinFonts } from "../themes";

const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const read = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable — choice still applies for this visit */
  }
};

const groups = [...new Set(skins.map((s) => s.group))];

export default function Header() {
  const [theme, setTheme] = useState(() => read("theme"));
  const [skinId, setSkinId] = useState(() => findSkin(read("skin")).id);
  const [scrolled, setScrolled] = useState(false);
  const skin = findSkin(skinId);

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.skin = skin.id;
    loadSkinFonts(skin);
  }, [skin]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = (theme ?? "dark") === "dark" ? "light" : "dark";
    setTheme(next);
    write("theme", next);
  };

  const pickSkin = (event) => {
    setSkinId(event.target.value);
    write("skin", event.target.value);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
        <img src={asset("logo.svg")} alt="" width="30" height="30" />
        <span>{profile.name}</span>
      </a>
      <nav aria-label="Sections">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <label className="skin-picker">
        <span className="sr-only">Design style</span>
        <Icon name="palette" />
        <select value={skin.id} onChange={pickSkin}>
          {groups.map((group) => (
            <optgroup key={group} label={group}>
              {skins.filter((s) => s.group === group).map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      {skin.modes && (
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle light and dark">
          <span className="theme-icon theme-icon--dark"><Icon name="sun" /></span>
          <span className="theme-icon theme-icon--light"><Icon name="moon" /></span>
        </button>
      )}
    </header>
  );
}
