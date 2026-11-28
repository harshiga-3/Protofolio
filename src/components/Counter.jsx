import { useEffect, useState } from 'react';

/** Counts 0 → target (one step every 180ms) once `start` is true, ending with "+". */
export default function Counter({ target, start }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let cur = 0;
    let timer;
    const step = () => {
      cur = Math.min(cur + 1, target);
      setValue(cur);
      if (cur < target) timer = setTimeout(step, 180);
    };
    step();
    return () => clearTimeout(timer);
  }, [start, target]);

  return <div className="stat-num">{value}{value === target && target > 0 ? '+' : ''}</div>;
}
