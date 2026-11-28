import { useEffect, useState } from "react";
import Icon from "./Icon";
import profile from "../data/profileData";
import { asset } from "../lib/asset";

const links = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

const readTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export default function Header() {
  const [theme, setTheme] = useState(readTheme);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const current = theme ?? "dark";
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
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
      <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
        <span className="theme-icon theme-icon--dark"><Icon name="sun" /></span>
        <span className="theme-icon theme-icon--light"><Icon name="moon" /></span>
      </button>
    </header>
  );
}
