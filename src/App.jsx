import { motion } from "framer-motion";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import ThemeToggle from "./components/ThemeToggle";
import developerData from "./data/developerData.json";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "dark bg-gray-900" : "bg-gray-50"
      }`}
    >
      <Header data={developerData} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Hero data={developerData.personalInfo} />
        <About data={developerData.personalInfo} />
        <Skills data={developerData.skills} />
        <Experience data={developerData.experience} />
        <Projects data={developerData.projects} />
        <Contact
          data={developerData.personalInfo}
          socialLinks={developerData.socialLinks}
        />
      </motion.main>
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
    </div>
  );
}

export default App;
