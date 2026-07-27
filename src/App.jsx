import { MotionConfig } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Gargalo from "./components/Gargalo";
import ComoFunciona from "./components/ComoFunciona";
import Camadas from "./components/Camadas";
import Repertorio from "./components/Repertorio";
import Piloto from "./components/Piloto";
import FAQ from "./components/FAQ";
import CTAFinal from "./components/CTAFinal";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {/* grão de filme: dá textura de cartaz/película no fundo escuro */}
      <div className="film-grain" aria-hidden />
      <main className="min-h-screen overflow-x-hidden">
        <Hero />
        <Marquee />
        <Gargalo />
        <ComoFunciona />
        <Camadas />
        <Repertorio />
        <Piloto />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </MotionConfig>
  );
}
