import HeroCanvas from './HeroCanvas.jsx';
import Counter from './Counter.jsx';
import { profile, projects, certificates } from '../data.js';

export default function Hero({ ready }) {
  return (
    <section className="hero" id="home">
      <div className="bg-glow1" />
      <div className="bg-glow2" />

      <div className="hero-left">
        <div className="hero-tag"><span className="hero-tag-dot" /> Available for work</div>
        <h1 className="name">
          <span className="line1">{profile.name}</span>
          <span className="line2">{profile.role}</span>
        </h1>
        <p className="hero-role">
          Crafting <span>digital experiences</span> with clean code &amp; creative design.
        </p>
        <div className="hero-btns">
          <a href="#contact" className="btn-hero-primary">Hire Me →</a>
          <a href={profile.cv} className="btn-hero-outline" download>Download CV</a>
        </div>
        <div className="stats">
          <div className="stat">
            <Counter target={projects.length} start={ready} />
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat">
            <Counter target={certificates.length} start={ready} />
            <div className="stat-label">Certifications</div>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <HeroCanvas />
      </div>
    </section>
  );
}
