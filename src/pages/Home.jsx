import Header from "../components/Header";
import Hero from "../components/Hero";
import Work from "../components/Work";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import useReveal from "../lib/useReveal";

export default function Home() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#work">Skip to work</a>
      <Header />
      <main className="page">
        <Hero />
        <Work />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
