import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Solutions from './components/Solutions';
import Portfolio from './components/Portfolio';
import CaseStudies from './components/CaseStudies';
import WorkflowShowcase from './components/WorkflowShowcase';
import Technologies from './components/Technologies';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#EEF2F6] dark:bg-[#0F141C] text-slate-800 dark:text-slate-200 transition-colors duration-200">
      <Header />

      <main>
        <Hero />
        <Stats />
        <Portfolio />
        <Solutions />
        <CaseStudies />
        <WorkflowShowcase />
        <Technologies />
        <Process />
        <Testimonials />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
