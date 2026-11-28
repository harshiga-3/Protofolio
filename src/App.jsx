import { useEffect, useState } from 'react';
import Stars from './components/Stars.jsx';
import Cursor from './components/Cursor.jsx';
import Loader from './components/Loader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Certificates from './components/Certificates.jsx';
import LeetCode from './components/LeetCode.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Stars />
      <Cursor />
      <Loader hidden={ready} />
      <Navbar />
      <Hero ready={ready} />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <LeetCode />
      <Contact />
      <Footer />
    </>
  );
}
