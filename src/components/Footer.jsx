import { profile, socials } from '../data.js';

export default function Footer() {
  return (
    <footer>
      <div className="foot-logo">{profile.logo}</div>
      <div className="foot-copy">© {new Date().getFullYear()} {profile.name} · Crafted with ♥</div>
      <div className="foot-links">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </div>
    </footer>
  );
}
