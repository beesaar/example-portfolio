import AmbientBackground from './components/AmbientBackground';
import EnergyConduit from './components/EnergyConduit';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-mist font-body flex">
      <AmbientBackground />
      <EnergyConduit />

      {/* Sidebar navigation */}
      <aside className="hidden lg:block w-72 fixed left-0 top-0 bottom-0 z-40 p-8">
        <Navbar />
      </aside>

      {/* Main content area */}
      <div className="flex-1 lg:pl-72">
        <main className="relative">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Resume />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </div>
  );
}
