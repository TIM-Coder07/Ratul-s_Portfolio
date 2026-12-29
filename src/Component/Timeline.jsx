"use client";
import { useEffect, useRef, useState } from "react";

const clips = [
  ["intro", "Intro"],
  ["formats", "Formats"],
  ["story", "Story"],
  ["process", "Process"],
  ["about", "About"],
  ["questions", "FAQ"],
  ["brief", "Brief"],
];

const pad = (number) => String(number).padStart(2, "0");

// The bar at the bottom is the page as an edit: one clip per section, and the playhead follows the scroll.
export default function Timeline() {
  const bar = useRef(null);
  const code = useRef(null);
  const [current, setCurrent] = useState("intro");

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight / 2;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const sections = clips.map(([id]) => document.getElementById(id)).filter(Boolean);
      let index = 0;
      sections.forEach((section, i) => { if (section.offsetTop <= line) index = i; });
      let progress = 0;
      if (sections[index]) {
        const inside = (line - sections[index].offsetTop) / sections[index].offsetHeight;
        progress = (index + Math.min(Math.max(inside, 0), 1)) / sections.length;
        setCurrent(sections[index].id);
      }
      if (window.scrollY <= 2) progress = 0;
      if (window.scrollY >= end - 2) progress = 1;
      bar.current?.style.setProperty("--at", progress);
      const frames = Math.round(progress * 30 * 24);
      if (code.current) code.current.textContent = `00:00:${pad(Math.floor(frames / 24))}:${pad(frames % 24)}`;
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <nav className="timeline" aria-label="Page sections">
      <span ref={code} className="timecode" aria-hidden="true">00:00:00:00</span>
      <div ref={bar} className="clips">
        {clips.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}><span>{label}</span></a>)}
        <i className="playhead" aria-hidden="true" />
      </div>
    </nav>
  );
}