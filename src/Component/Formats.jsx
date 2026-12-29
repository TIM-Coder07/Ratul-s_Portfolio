"use client";
import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import Art from "./Art";
import { contact, tracks } from "@/data/site";

function Card({ item, onOpen }) {
  const clip = useRef(null);
  const face = <><Art name={item.art} /><span className="card-name">{item.name}</span></>;
  if (!item.video) return <div className="card">{face}</div>;

  const play = () => clip.current?.play().catch(() => {});
  const stop = () => clip.current?.pause();
  return (
    <button type="button" className="card" onClick={() => onOpen(item)} onPointerEnter={play} onPointerLeave={stop} onFocus={play} onBlur={stop} aria-label={`Watch ${item.name} with sound`}>
      {face}
      <video ref={clip} src={`${item.video}#t=0.1`} muted loop playsInline preload="metadata" />
      <span className="card-play"><Play size={16} fill="currentColor" /></span>
    </button>
  );
}

export default function Formats() {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);

  const show = (item) => {
    setOpen(item);
    dialog.current.showModal();
  };

  return (
    <>
      {tracks.map((track, index) => (
        <div key={track.name} className="track">
          <div className="track-head">
            <h3>{track.name}</h3>
            <p>{track.note}</p>
          </div>
          <ul className="track-row" tabIndex={0} aria-label={`${track.name} formats`}>
            {track.formats.map((item) => <li key={item.name}><Card item={item} onOpen={show} /></li>)}
            {index === tracks.length - 1 && (
              <li className="ask">
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  <strong>Not on the list?</strong>
                  <span>Tell me your idea and I’ll find the format.</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      ))}
      <dialog ref={dialog} className="player" aria-label={open?.name} onClose={() => setOpen(null)} onClick={(event) => event.target === event.currentTarget && dialog.current.close()}>
        <button type="button" onClick={() => dialog.current.close()} aria-label="Close video"><X size={20} /></button>
        {open && <video src={open.video} controls autoPlay playsInline />}
      </dialog>
    </>
  );
}