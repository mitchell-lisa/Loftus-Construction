"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { photo } from "@/lib/photos";
import Speed from "./Speed";

const stages = [
  { k: "chapman-road-8347", date: "December 2025", title: "Substructure", text: "Crew tying rebar in the footing forms at Chapman Road." },
  { k: "brownsville-11", date: "April 23, 2026", title: "Deck pour", text: "Mixer, paver and crew working across the new span." },
  { k: "brownsville-untitled-04", date: "April 2025", title: "Demolition", text: "The old abutments come out beside the water." },
  { k: "brownsville-start-3450", date: "October 2024", title: "The old bridge", text: "Brownsville Road over Neshaminy Creek, debris packed against the pier." },
];

export default function Sequence() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const prog = Math.min(1, Math.max(0, total > 0 ? -r.top / total : 0));
      setP(prog);
      setI(Math.min(stages.length - 1, Math.floor(prog * stages.length * 0.999)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return (
    <section ref={ref} className="seq" style={{ height: `${stages.length * 70 + 20}svh` }} aria-label="Brownsville Road, from the new span back to the old bridge">
      <div className="seq-stick">
        {stages.map((s, j) => {
          const ph = photo(s.k);
          return (
            <div key={s.k} className={`seq-frame ${j === i ? "on" : ""}`} aria-hidden={j !== i}>
              <Image src={ph.src} alt={j === i ? ph.alt : ""} fill priority sizes="100vw" quality={85} className={`object-cover ${j === 0 ? "hero-open" : ""}`} />
            </div>
          );
        })}
        <div className="seq-shade" />
        <div className="wrap seq-copy">
          <div>
            <Speed className="speed-white seq-speed" />
            <h1 className="seq-title">Difficult heavy construction, since 1994.</h1>
          </div>
          <div className="seq-stage">
            <ol className="seq-steps">
              {stages.map((s, j) => (
                <li key={s.k} className={j === i ? "on" : j < i ? "done" : ""}>
                  <span className="seq-date tnum">{s.date}</span>
                  <span className="seq-name">{s.title}</span>
                </li>
              ))}
            </ol>
            <p className="seq-text" aria-live="polite">{stages[i].text}</p>
            <div className="seq-bar"><span style={{ transform: `scaleX(${p})` }} /></div>
            <Link href="/projects/brownsville-road" className="seq-link">The full Brownsville Road story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
