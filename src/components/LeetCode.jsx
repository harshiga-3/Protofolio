import Reveal from './Reveal.jsx';
import { leetcodeBadges, leetcodeIcon } from '../data.js';

export default function LeetCode() {
  return (
    <section id="leetcode">
      <Reveal className="section-header">
        <div className="section-label">Problem Solving</div>
        <h2 className="section-title">LeetCode Badges</h2>
        <div className="divider" />
        <p className="section-sub">Badges earned on LeetCode.</p>
      </Reveal>

      <Reveal className="lc-grid">
        {leetcodeBadges.map((b) => (
          <div className="lc-badge" key={b.name}>
            {b.img ? (
              <img src={b.img} alt={b.name} />
            ) : (
              <div className="lc-empty" dangerouslySetInnerHTML={{ __html: leetcodeIcon }} />
            )}
            <div className="lc-name">{b.name}</div>
            <div className="lc-sub">{b.sub}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
