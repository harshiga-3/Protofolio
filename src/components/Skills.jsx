import { useEffect, useRef, useState } from 'react';
import { skills } from '../data.js';

const SATELLITES = ['Core', 'Sync', 'Grid', 'Node'];

export default function Skills() {
  const ringRef = useRef(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(null);
  const [orbit, setOrbit] = useState({ cx: 0, cy: 0, r: 0 });

  // spin the 3D ring (paused while a skill is open)
  useEffect(() => {
    let angle = 0;
    let raf;
    const loop = () => {
      if (!pausedRef.current && ringRef.current) {
        angle += 0.22;
        ringRef.current.style.transform = `rotateY(${angle}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  const open = (skill) => {
    pausedRef.current = true;
    setOrbit({ cx: window.innerWidth / 2, cy: window.innerHeight / 2, r: Math.min(220, window.innerWidth * 0.42) });
    setActive(skill);
  };

  const close = () => {
    pausedRef.current = false;
    setActive(null);
  };

  // keep the last skill's text visible while the HUD fades out
  const [shown, setShown] = useState(skills[0]);
  useEffect(() => { if (active) setShown(active); }, [active]);

  return (
    <>
      <section id="skills" className="skill-hud-section">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <div className="section-label">What I Know</div>
          <h2 className="section-title">Skill Matrix</h2>
          <div className="divider" style={{ margin: '0 auto 1rem' }} />
          <p className="section-sub" style={{ margin: '0 auto', textAlign: 'center' }}>
            Click any node to enter the skill interface.
          </p>
        </div>

        <div className="scene">
          <div className="ring" ref={ringRef}>
            {skills.map((s, i) => (
              <div
                key={s.title}
                className="skill-card"
                style={{ '--i': i }}
                onClick={(e) => { e.stopPropagation(); open(s); }}
              >
                <span className="skill-icon" dangerouslySetInnerHTML={{ __html: s.icon }} />
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={`hud ${active ? 'active' : ''}`} onClick={close}>
        <div className="hud-core" onClick={(e) => e.stopPropagation()}>
          <div className="hud-inner">
            <h2>{shown.title}</h2>
            <div className="hud-type">{shown.type}</div>
            <p>{shown.desc}</p>
          </div>
        </div>

        {active &&
          SATELLITES.map((label, i) => {
            const a = (i * Math.PI) / 2;
            return (
              <div
                key={label}
                className="tag-orbit"
                style={{
                  left: orbit.cx + orbit.r * Math.cos(a) - 36,
                  top: orbit.cy + orbit.r * Math.sin(a) - 36,
                  animationDelay: i * 0.2 + 's',
                }}
              >
                {label}
              </div>
            );
          })}

        <div className="hud-close-hint" onClick={close}>[ CLOSE ]</div>
      </div>
    </>
  );
}
