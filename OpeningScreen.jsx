import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MemoryPhoto from "./MemoryPhoto";
import { timelineMemories } from "../data/memories";

gsap.registerPlugin(ScrollTrigger);

export default function MemoryTimeline() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray(".timeline-row");

      rows.forEach((row, i) => {
        const fromLeft = i % 2 === 0;
        const photo = row.querySelector(".timeline-photo");
        const text = row.querySelector(".timeline-text");
        const date = row.querySelector(".timeline-date");

        gsap.set(photo, { x: fromLeft ? -60 : 60, opacity: 0 });
        gsap.set(text, { y: 24, opacity: 0 });
        gsap.set(date, { opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 78%",
            end: "top 40%",
            scrub: false,
            toggleActions: "play none none reverse",
          },
        });

        tl.to(photo, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" })
          .to(text, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.55")
          .to(date, { opacity: 1, duration: 0.6 }, "-=0.4");
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 60%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-paper grain py-24 sm:py-32 px-6 sm:px-12"
    >
      <h2 className="font-display italic text-center text-3xl sm:text-5xl text-ink mb-20 sm:mb-28">
        a few moments, out of thousands
      </h2>

      <div className="relative max-w-4xl mx-auto">
        <div
          ref={lineRef}
          className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gold/40"
        />

        <div className="flex flex-col gap-20 sm:gap-28">
          {timelineMemories.map((m, i) => {
            const fromLeft = i % 2 === 0;
            return (
              <div
                key={m.id}
                className={`timeline-row flex flex-col sm:flex-row items-center gap-6 sm:gap-12 ${
                  fromLeft ? "" : "sm:flex-row-reverse"
                }`}
              >
                <div className="timeline-photo w-40 sm:w-56 aspect-[4/5] bg-cream p-2 shadow-xl shrink-0 rotate-[-2deg]">
                  <MemoryPhoto image={m.image} index={i} alt={m.text} />
                </div>
                <div className={`text-center ${fromLeft ? "sm:text-left" : "sm:text-right"} sm:flex-1`}>
                  <p className="timeline-date font-body uppercase tracking-[0.2em] text-xs text-gold mb-2">
                    {m.date}
                  </p>
                  <p className="timeline-text font-hand text-3xl sm:text-4xl text-ink leading-snug">
                    {m.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
