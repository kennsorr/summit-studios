"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      '"Summit Studios completely transformed our online presence. Their strategic approach to digital marketing doubled our leads within three months. The team is responsive, creative, and truly invested in our success."',
    initials: "JM",
    name: "James Mitchell",
    role: "CEO, Helios Inc",
  },
  {
    quote:
      '"The website they built for us isn\'t just beautiful — it converts. We saw a 180% increase in online inquiries within the first month of launch. Their attention to UX detail is unmatched."',
    initials: "SR",
    name: "Sarah Rodriguez",
    role: "Marketing Director, NovaTech",
  },
  {
    quote:
      '"Working with Summit Studios on our app was a game-changer. They took our vision and delivered a product that exceeded expectations. Professional, on-time, and within budget — everything you want in a partner."',
    initials: "AK",
    name: "Amir Khan",
    role: "Founder, Pulse Media",
  },
];

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const n = testimonials.length;
  const slidePct = 100 / n;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.width = `${n * 100}%`;
    track.querySelectorAll(".testimonial").forEach((el) => {
      const s = el as HTMLElement;
      s.style.flex = `0 0 ${slidePct}%`;
      s.style.width = `${slidePct}%`;
      s.style.maxWidth = `${slidePct}%`;
    });
  }, [n, slidePct]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translateX(-${slidePct * index}%)`;
    track.style.transition = "transform 0.5s cubic-bezier(.4,0,.2,1)";
  }, [index, slidePct]);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % n);
    }, 5000);
    return () => clearInterval(t);
  }, [n]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let startX = 0;
    const onStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    const onEnd = (e: TouchEvent) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        setIndex((i) => (diff > 0 ? i + 1 : i - 1 + n) % n);
      }
    };
    viewport.addEventListener("touchstart", onStart, { passive: true });
    viewport.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      viewport.removeEventListener("touchstart", onStart);
      viewport.removeEventListener("touchend", onEnd);
    };
  }, [n]);

  return (
    <>
      <div className="testimonials-viewport" ref={viewportRef}>
        <div className="testimonials-track" ref={trackRef} id="testimonialsTrack">
          {testimonials.map((t) => (
            <div className="testimonial" key={t.name}>
              <div className="testimonial__stars">★★★★★</div>
              <p className="testimonial__text">{t.quote}</p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">{t.initials}</div>
                <div>
                  <div className="testimonial__name">{t.name}</div>
                  <div className="testimonial__role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="testimonials-dots">
        {testimonials.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? "active" : undefined}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </>
  );
}
