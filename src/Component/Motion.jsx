"use client";
import { useEffect } from "react";

const REVEAL = "h2, .intro, .track, .questions div, .arc, .pair p, .steps li, .tools, .faq details, .brief, .links li, .brands li";

// Runs every scroll and mouse effect. The looks are in src/app/motion.css.
// If someone has "reduce motion" on, or JavaScript fails, the page simply shows without effects.
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const hero = document.querySelector(".hero");
    const targets = [...document.querySelectorAll(REVEAL)];

    // Headings: wrap each word so it can slide up from behind an edge.
    document.querySelectorAll("h2").forEach((heading) => {
      if (heading.querySelector(".word")) return;
      const words = heading.textContent.split(" ");
      heading.replaceChildren(...words.flatMap((text, i) => {
        const word = document.createElement("span");
        const inner = document.createElement("span");
        word.className = "word";
        inner.textContent = text;
        inner.style.setProperty("--i", i);
        word.append(inner);
        return i ? [" ", word] : [word];
      }));
    });

    targets.forEach((el) => el.style.setProperty("--i", Math.min([...el.parentElement.children].indexOf(el), 6)));
    document.querySelectorAll(".track-row").forEach((row) => [...row.children].forEach((el, i) => el.style.setProperty("--i", i)));
    root.classList.add("motion");

    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      reveal.unobserve(entry.target);
    }), { rootMargin: "0px 0px -10% 0px" });
    targets.forEach((el) => reveal.observe(el));

    // Card drawings only move while they are on screen.
    const live = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle("live", entry.isIntersecting)));
    document.querySelectorAll(".track").forEach((el) => live.observe(el));

    // The step in the middle of the screen lights up.
    const focus = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle("now", entry.isIntersecting)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".steps li").forEach((el) => focus.observe(el));

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
        hero.style.setProperty("--s", progress.toFixed(3));
        if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) targets.forEach((el) => el.classList.add("in"));
      });
    };

    let card = null;
    const flat = () => {
      card?.style.removeProperty("--rx");
      card?.style.removeProperty("--ry");
      card = null;
    };
    const onPointer = (event) => {
      if (event.pointerType !== "mouse") return;
      if (hero.contains(event.target)) {
        hero.style.setProperty("--mx", (event.clientX / window.innerWidth - 0.5).toFixed(3));
        hero.style.setProperty("--my", (event.clientY / window.innerHeight - 0.5).toFixed(3));
      }
      const next = event.target.closest(".card");
      if (next !== card) flat();
      if (!next) return;
      card = next;
      const box = next.parentElement.getBoundingClientRect();
      next.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 18}deg`);
      next.style.setProperty("--rx", `${((event.clientY - box.top) / box.height - 0.5) * -14}deg`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      [reveal, live, focus].forEach((observer) => observer.disconnect());
      root.classList.remove("motion");
    };
  }, []);

  return null;
}