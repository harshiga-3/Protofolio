import { useMemo } from 'react';

const COUNT = 200;

/** Twinkling starfield background (fixed behind the whole page). */
export default function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: COUNT }, () => ({
        left: Math.random() * 100 + 'vw',
        top: Math.random() * 100 + 'vh',
        animationDuration: 1 + Math.random() * 3 + 's', // 1–4s twinkle
        animationDelay: Math.random() * 3 + 's',
      })),
    []
  );

  return (
    <div id="stars">
      {stars.map((style, i) => (
        <div key={i} className="star" style={style} />
      ))}
    </div>
  );
}
