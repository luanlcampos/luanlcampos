import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import SkillsEducation from "./components/SkillsEducation";
import AboutContact from "./components/AboutContact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Experience />
        <Projects />
        <SkillsEducation />
        <AboutContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
