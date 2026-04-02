"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Projects Delivered", value: "150+", numeric: 150, suffix: "+" },
  { label: "Happy Clients", value: "40+", numeric: 40, suffix: "+" },
  { label: "Client Retention", value: "95%", numeric: 95, suffix: "%" },
  { label: "Average ROI", value: "3x", numeric: 3, suffix: "x" },
];

export function StatsCounter() {
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section section--gray animate-in">
      <div className="container" ref={ref}>
        <div className="stats">
          {stats.map((s) => (
            <StatCell key={s.label} stat={s} animate={shown} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCell({
  stat,
  animate,
}: {
  stat: (typeof stats)[0];
  animate: boolean;
}) {
  const [display, setDisplay] = useState(
    () => `0${stat.suffix}` as string
  );

  useEffect(() => {
    if (!animate) return;
    const duration = 2000;
    const start = performance.now();
    const target = stat.numeric;
    const suffix = stat.suffix;

    function frame(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.floor(target * eased);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) requestAnimationFrame(frame);
      else setDisplay(stat.value);
    }
    requestAnimationFrame(frame);
  }, [animate, stat]);

  return (
    <div className="stat">
      <div className="stat__number">{display}</div>
      <div className="stat__label">{stat.label}</div>
    </div>
  );
}
