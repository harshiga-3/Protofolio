import { useEffect, useState } from 'react';
import { navLinks, profile } from '../data.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <a href="#home" className="logo">{profile.logo}</a>
      <ul className="nav-links">
        {navLinks.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
      <a href="#contact" className="btn-primary">Hire Me</a>
    </nav>
  );
}
