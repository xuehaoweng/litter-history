import { useState, useEffect } from "react";
import { useReveal } from "./hooks/useReveal";
import { modalData } from "./data/modals";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import DynastyScroll from "./components/DynastyScroll/DynastyScroll";
import FeaturedBanner from "./components/FeaturedBanner/FeaturedBanner";
import StoryGrid from "./components/StoryGrid/StoryGrid";
import Figures from "./components/Figures/Figures";
import Timeline from "./components/Timeline/Timeline";
import Quiz from "./components/Quiz/Quiz";
import KnowledgeCards from "./components/KnowledgeCards/KnowledgeCards";
import Modal from "./components/Modal/Modal";
import Footer from "./components/Footer/Footer";
import styles from "./App.module.css";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [dynastyFilter, setDynastyFilter] = useState("all");
  const [modalId, setModalId] = useState(null);
  useReveal();

  function openModal(id) {
    setModalId(id);
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    setModalId(null);
    document.body.style.overflow = "";
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Navbar onSearch={setSearchQuery} />
      <Hero />
      <section id="dynasties" className={styles.dynastySection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>🏛️ 历史朝代</h2>
          <span className={styles.sectionTitleEn}>Dynasties of China</span>
        </div>
        <DynastyScroll
          activeFilter={dynastyFilter}
          onFilter={setDynastyFilter}
        />
      </section>
      <div className={styles.wrap}>
        <FeaturedBanner onOpen={openModal} />
        <StoryGrid
          searchQuery={searchQuery}
          dynastyFilter={dynastyFilter}
          onFilterChange={setDynastyFilter}
          onOpen={openModal}
        />
        <Figures onOpen={openModal} />
        <Timeline />
        <Quiz />
        <KnowledgeCards onOpen={openModal} />
      </div>
      <Footer />
      {modalId && <Modal data={modalData[modalId]} onClose={closeModal} />}
    </>
  );
}
