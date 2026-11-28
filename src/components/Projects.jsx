import { useEffect, useRef, useState } from 'react';
import { projects } from '../data.js';

/** little particle burst where a sphere was clicked */
function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    const a = Math.random() * 2 * Math.PI;
    const dist = Math.random() * 110 + 40;
    p.style.transition = `transform ${Math.random() * 0.4 + 0.4}s cubic-bezier(.1,.8,.3,1),opacity .6s`;
    document.body.appendChild(p);
    setTimeout(() => {
      p.style.transform = `translate(${Math.cos(a) * dist}px,${Math.sin(a) * dist}px) scale(.1)`;
      p.style.opacity = '0';
    }, 20);
    setTimeout(() => p.remove(), 750);
  }
}

export default function Projects() {
  const [selected, setSelected] = useState(null); // project currently open in the popup
  const [open, setOpen] = useState(false);

  const wrapRef = useRef(null);
  const galaxyRef = useRef(null);
  const rotRefs = useRef({ 1: null, 2: null });
  const projRefs = useRef({}); // id -> .galaxy-project element
  const openRef = useRef(false);
  const ctl = useRef({ targetZoom: 1, targetRotY: 0 });

  useEffect(() => { openRef.current = open; }, [open]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const galaxy = galaxyRef.current;
    const nodes = Object.entries(projRefs.current).map(([id, el]) => ({ id, el, card: el.firstChild }));

    let base = 0, zoom = 1, rotX = 0, rotY = 0, targetRotX = 0;
    let hover = false, dragging = false, sx = 0, sy = 0;
    let pending = null, px = 0, py = 0;
    let raf;

    // Geometry hit-test: browsers can miss clicks on continuously animated 3D elements,
    // so we compare the pointer with each sphere's on-screen circle instead.
    const projectAt = (x, y) => {
      let best = null, bestD = Infinity;
      nodes.forEach((n) => {
        const r = n.card.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        if (d <= r.width / 2 + 6 && d < bestD) { best = n.id; bestD = d; }
      });
      return best;
    };

    const loop = () => {
      if (!hover && !openRef.current) base += 0.12;
      if (rotRefs.current[1]) rotRefs.current[1].style.transform = `rotate(${base}deg)`;
      if (rotRefs.current[2]) rotRefs.current[2].style.transform = `rotate(${-base * 0.5}deg)`;
      nodes.forEach((n) => {
        const orbit = projects.find((p) => p.id === n.id).orbit;
        n.el.style.setProperty('--global-rot', (orbit === 1 ? base : -base * 0.5) + 'deg');
      });
      rotX += (targetRotX - rotX) * 0.08;
      rotY += (ctl.current.targetRotY - rotY) * 0.08;
      zoom += (ctl.current.targetZoom - zoom) * 0.08;
      galaxy.style.transform = `rotateX(${rotY}deg) rotateY(${rotX}deg) scale(${zoom})`;
      raf = requestAnimationFrame(loop);
    };
    loop();

    const onDown = (e) => {
      pending = projectAt(e.clientX, e.clientY);
      px = e.clientX; py = e.clientY;
      if (!pending) { dragging = true; sx = e.clientX; sy = e.clientY; }
    };
    const onMove = (e) => {
      const inside = e.target.closest && e.target.closest('#galaxyWrapper');
      const over = inside ? projectAt(e.clientX, e.clientY) : null;
      hover = !!over;
      wrap.style.cursor = over ? 'pointer' : '';
      if (dragging) {
        targetRotX += (e.clientX - sx) * 0.22;
        ctl.current.targetRotY = Math.max(-38, Math.min(38, ctl.current.targetRotY - (e.clientY - sy) * 0.22));
        sx = e.clientX; sy = e.clientY;
      }
    };
    const onUp = (e) => {
      dragging = false;
      if (pending && Math.hypot(e.clientX - px, e.clientY - py) < 10) {
        const proj = projects.find((p) => p.id === pending);
        setSelected(proj);
        setOpen(true);
        ctl.current.targetZoom = 1.2;
        ctl.current.targetRotY = 20;
        burst(e.clientX, e.clientY);
      }
      pending = null;
    };
    const onCancel = () => { pending = null; dragging = false; };

    // touch drag to rotate
    const onTouchStart = (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    const onTouchMove = (e) => {
      targetRotX += (e.touches[0].clientX - sx) * 0.2;
      ctl.current.targetRotY = Math.max(-38, Math.min(38, ctl.current.targetRotY - (e.touches[0].clientY - sy) * 0.2));
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    };

    wrap.addEventListener('pointerdown', onDown);
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onCancel);
    wrap.addEventListener('touchstart', onTouchStart, { passive: true });
    wrap.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onCancel);
      wrap.removeEventListener('touchstart', onTouchStart);
      wrap.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  const close = () => {
    setOpen(false);
    ctl.current.targetZoom = 1;
    ctl.current.targetRotY = 0;
  };

  const activeOrbit = open && selected ? selected.orbit : null;

  return (
    <section id="projects" className="galaxy-projects-section">
      <div className="section-header" style={{ textAlign: 'center', position: 'relative', marginBottom: 0 }}>
        <div className="section-label">Case Studies</div>
        <h2 className="section-title">Project Galaxy</h2>
        <div className="divider" style={{ margin: '0 auto 1rem' }} />
        <p className="section-sub" style={{ margin: '0 auto', textAlign: 'center' }}>
          Drag to rotate — click a sphere to explore a project.
        </p>
      </div>

      <div className="galaxy-wrapper" id="galaxyWrapper" ref={wrapRef}>
        <div className="galaxy" ref={galaxyRef}>
          <div className="galaxy-core">CORE</div>

          {[1, 2].map((o) => (
            <div key={o} className={`galaxy-orbit o${o} ${activeOrbit === o ? 'active' : ''}`}>
              <div className="galaxy-rotator" ref={(el) => (rotRefs.current[o] = el)}>
                {projects.filter((p) => p.orbit === o).map((p) => (
                  <div
                    key={p.id}
                    className="galaxy-project"
                    ref={(el) => { if (el) projRefs.current[p.id] = el; }}
                    style={{ '--a': `${p.angle}deg`, '--r': `var(--r${o})` }}
                  >
                    <div className="galaxy-project-card">
                      {p.short}
                      <span>{p.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`hud-overlay ${open ? 'active' : ''}`} onClick={close}>
        {selected && (
          <div className="hud-terminal" onClick={(e) => e.stopPropagation()}>
            <div className="hud-header">
              <h2>{selected.title}</h2>
              <div className="hud-tag">{selected.tag}</div>
            </div>
            <div className="hud-body">{selected.desc}</div>
            <div className="tech-pill-container">
              {selected.tech.map((t) => (
                <span key={t} className="t-pill">{t}</span>
              ))}
            </div>
            <div className="hud-actions">
              {selected.git && (
                <a href={selected.git} target="_blank" rel="noreferrer" className="btn-hud btn-hud-git">⌥ Source GitHub</a>
              )}
              {selected.demo && (
                <a href={selected.demo} target="_blank" rel="noreferrer" className="btn-hud btn-hud-demo">▶ Live Demo</a>
              )}
            </div>
            <button className="btn-hud-close" onClick={close}>[ Close ]</button>
          </div>
        )}
      </div>
    </section>
  );
}
