import { Contact } from './components/Contact';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { StatementBand } from './components/StatementBand';
import { Workbench } from './components/Workbench';

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <StatementBand />
        <Workbench />
        <Projects />
        <ExperienceSection />
      </main>

      <Contact />
    </>
  );
}

export default App;
