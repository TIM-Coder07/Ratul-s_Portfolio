"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import CopyEmail from "@/Component/CopyEmail";
import { contact } from "@/data/site";
import { brand, crafts, specs } from "./content";
import Still from "./Still";
import s from "./camera.module.css";

// The 3D code is only downloaded on devices that will show it.
const Scene = dynamic(() => import("./Scene"), { ssr: false });
const outside = { target: "_blank", rel: "noreferrer" };
const calm = "(prefers-reduced-motion: reduce)";

let strong = null;
function isStrong() {
  if (strong !== null) return strong;
  const { deviceMemory = 8, hardwareConcurrency = 8, connection } = navigator;
  strong = deviceMemory > 2 && hardwareConcurrency > 2 && !connection?.saveData && !!document.createElement("canvas").getContext("webgl2");
  return strong;
}

// For testing: add ?view=static or ?view=3d to the address.
function show3D() {
  const view = new URLSearchParams(window.location.search).get("view");
  if (view) return view === "3d";
  return !window.matchMedia(calm).matches && isStrong();
}
function onCalmChange(callback) {
  const query = window.matchMedia(calm);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function Lines({ as: Tag, className, lines, ...rest }) {
  return <Tag className={className} {...rest}>{lines.map((line) => <b key={line} className={s.line}><b>{line} </b></b>)}</Tag>;
}

export default function Landing() {
  const able = useSyncExternalStore(onCalmChange, show3D, () => false);
  const [slow, setSlow] = useState(false);
  const [ready, setReady] = useState(false);
  const [focus, setFocus] = useState(-1);
  const root = useRef(null);
  const line = useRef(null);
  const ring = useRef(null);
  // p runs from 0 to 4: hero, craft opens, craft ends, specs, contact.
  const flow = useRef({ p: 0, focus: -1, x: 0, y: 0, wake: () => {} });
  const live = able && !slow;

  useEffect(() => {
    if (!live) return;
    const page = root.current;
    const state = flow.current;
    const html = document.documentElement;
    const craft = page.querySelector("#craft");
    const spec = page.querySelector("#specs");
    let stops = [0, 1, 2, 3, 4];

    const update = () => {
      const y = window.scrollY;
      let i = 0;
      while (i < 3 && y >= stops[i + 1]) i++;
      state.p = i + Math.min(Math.max((y - stops[i]) / Math.max(stops[i + 1] - stops[i], 1), 0), 1);
      state.focus = state.p >= 1 && state.p < 2.12 ? Math.min(Math.floor((state.p - 1) * crafts.length), crafts.length - 1) : -1;
      setFocus(state.focus);
      page.style.setProperty("--p", (state.p / 4).toFixed(4));
      page.style.setProperty("--warm", Math.max(state.p - 3, 0).toFixed(3));
      state.wake();
    };
    const measure = () => {
      const view = window.innerHeight;
      stops = [0, craft.offsetTop, craft.offsetTop + craft.offsetHeight - view, spec.offsetTop + (view > window.innerWidth ? 0 : Math.max(spec.offsetHeight - view, 0) / 2), html.scrollHeight - view];
      update();
    };

    html.style.scrollBehavior = "auto"; // Lenis does the smoothing
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.09 });
    lenis.on("scroll", update);
    const size = new ResizeObserver(measure);
    size.observe(page);

    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.dataset.in = "";
    }), { rootMargin: "0px 0px -12% 0px" });
    page.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const onPointer = (event) => {
      if (event.pointerType !== "mouse") return;
      state.x = event.clientX / window.innerWidth - 0.5;
      state.y = event.clientY / window.innerHeight - 0.5;
      state.wake();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      lenis.destroy();
      size.disconnect();
      reveal.disconnect();
      window.removeEventListener("pointermove", onPointer);
      html.style.scrollBehavior = "";
    };
  }, [live]);

  return (
    <main ref={root} className={`${s.page} ${live ? s.live : ""} ${live && ready ? s.ready : ""}`}>
      <div className={s.glow} aria-hidden="true" />
      {live && (
        <div className={s.stage} aria-hidden="true">
          <Scene flowRef={flow} lineRef={line} ringRef={ring} onReady={() => setReady(true)} onSlow={() => setSlow(true)} />
          <svg className={s.callout} data-on={focus >= 0 || undefined}>
            <polyline ref={line} />
            <circle ref={ring} r="13" />
          </svg>
        </div>
      )}

      <nav className={s.nav} aria-label="Main">
        <a href="#top" className={s.brand}>{brand}</a>
        <div className={s.links}>
          <a href="#craft">Craft</a>
          <a href="#specs">Specs</a>
          <a href="#contact">Contact</a>
        </div>
        <a href={contact.whatsapp} {...outside} className={s.cta}>Send a brief</a>
      </nav>

      <section id="top" className={s.hero}>
        <Lines as="h1" className={s.title} lines={["No camera", "needed"]} />
        <div className={s.still}><Still /></div>
        <div className={s.lead}>
          <p>I make the whole ad with AI, from the story to the last caption. You send product photos, your offer and a brief.</p>
          <div className={s.row}>
            <a href={contact.whatsapp} {...outside} className={s.cta}>Send me your brief</a>
            <a href="#craft" className={s.quiet}>See what replaces it</a>
          </div>
        </div>
      </section>

      <section id="craft" className={s.craft}>
        <div className={s.pin}>
          <Lines as="h2" className={s.heading} lines={["One editor", "does the work", "of a film set"]} data-reveal="" />
          <ol className={s.parts}>
            {crafts.map(([name, text], i) => (
              <li key={name} data-active={focus === i || undefined}>
                <h3>{name}</h3>
                <div><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="specs" className={s.specs}>
        <div>
          <Lines as="h2" className={s.heading} lines={["What you", "get back"]} data-reveal="" />
          <dl>{specs.map(([name, text]) => <div key={name} data-reveal=""><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section id="contact" className={s.contact}>
        <div>
          <Lines as="h2" className={s.finale} lines={["Send the brief", "and sit tight"]} data-reveal="" />
          <p>I’ll reply with a price and a delivery date.</p>
          <div className={`${s.row} ${s.actions}`}>
            <a href={contact.whatsapp} {...outside} className={s.cta}>Message on WhatsApp</a>
            <CopyEmail email={contact.email} />
          </div>
          <p className={s.small}><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.instagram} {...outside}>Instagram</a><Link href="/">All formats</Link></p>
        </div>
      </section>
    </main>
  );
}