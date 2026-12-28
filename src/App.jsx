import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Majors from './components/Majors';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import News from './components/News';
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTopButton from './components/ui/ScrollTopButton';
import useScrollSpy from './hooks/useScrollSpy';
import { sectionIds } from './data/content';

export default function App() {
  const activeId = useScrollSpy(sectionIds);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-[13px] focus:font-bold focus:text-brand-700 focus:shadow-card"
      >
        پرش به محتوای اصلی
      </a>

      <Navbar activeId={activeId} />

      <main id="main">
        <Hero />
        <About />
        <Majors />
        <Facilities />
        <Gallery />
        <News />
        <Admissions />
        <Contact />
      </main>

      <Footer />
      <ScrollTopButton />
    </div>
  );
}
