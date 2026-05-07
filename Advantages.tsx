import { useState } from "react";
import SakuraPetals from "./components/SakuraPetals";
import CursorGlow from "./components/CursorGlow";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Courses from "./components/Courses";
import Advantages from "./components/Advantages";
import InfoSection from "./components/InfoSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import RegistrationModal from "./components/RegistrationModal";
import FloatingCTA from "./components/FloatingCTA";
import WelcomePopup from "./components/WelcomePopup";
import PageLoader from "./components/PageLoader";
import TopProgress from "./components/TopProgress";
import useScrollReveal from "./hooks/useScrollReveal";
import { openPresentation } from "./utils/openInfo";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultCourse, setDefaultCourse] = useState<string | undefined>();

  useScrollReveal();

  const openRegister = (course?: string) => {
    setDefaultCourse(course);
    setModalOpen(true);
  };

  // "Batafsil ma'lumot" tugmasi bosilganda darhol Canva taqdimoti
  // yangi tabda ochiladi (Canva iframe ichida ko'rinmaydi —
  // X-Frame-Options cheklovi sababli).
  const openInfo = () => openPresentation();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <PageLoader />
      <TopProgress />
      <SakuraPetals count={20} />
      <CursorGlow />
      <Header onRegister={() => openRegister()} onInfo={openInfo} />

      <main>
        <Hero onRegister={() => openRegister()} onInfo={openInfo} />
        <Marquee />
        <About />
        <Courses onRegister={(c) => openRegister(c)} />
        <Advantages />
        <InfoSection onOpen={openInfo} />
        <Contact />
      </main>

      <Footer onRegister={() => openRegister()} onInfo={openInfo} />
      <FloatingCTA onRegister={() => openRegister()} />
      <WelcomePopup onRegister={() => openRegister()} />
      <RegistrationModal
        open={modalOpen}
        defaultCourse={defaultCourse}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
