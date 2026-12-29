// Small poster drawings for the format cards. A card uses its drawing until it has a real video.
function Person({ x, y, s = 1, skin = "#f2b98f", hair = "#1b1014", top = "#fff", flip = 1, move = "bob" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <g className={move}>
        <path d="M-19 48C-19 25-10 19 0 19s19 6 19 29z" fill={top} />
        <path d="M-5 10h10v11q-5 5-10 0z" fill={skin} />
        <ellipse cy="2" rx="10.5" ry="12.5" fill={skin} />
        <path d="M-11.5 1C-13-13-4-17 3-15c8 1 10 7 8.5 14C9-5 5-7-1-7c-6 0-8 3-10.5 8z" fill={hair} />
      </g>
    </g>
  );
}

const art = {
  drama: ["#2a1238", <>
    <path className="glow" d="M8 0h30L74 160H38z" fill="#ff9d4d" /><path d="M46 0h16l36 160H82z" fill="#ff9d4d" opacity=".55" />
    <Person x={27} y={62} s={1.05} top="#0e0718" skin="#d98f68" flip={-1} /><Person x={64} y={68} s={1.05} top="#7c1f3d" hair="#4b1d12" move="bob late" />
  </>],
  debate: ["#1d4bff", <>
    <path d="M0 0h52L38 160H0z" fill="#e6213a" />
    <Person x={23} y={58} top="#4d0714" move="talk" /><Person x={67} y={58} top="#071a63" hair="#6b3a1c" flip={-1} move="talk late" />
    <path d="M7 98h32l-4 34H11zM51 98h32l-4 34H55z" fill="#fff" />
  </>],
  interview: ["#0d6b61", <>
    <circle cx="45" cy="62" r="42" fill="#13917f" />
    <Person x={24} y={62} top="#f5e6c8" /><Person x={66} y={62} top="#062e2a" hair="#e3b04b" flip={-1} move="bob late" />
    <g className="tip"><path d="M43 88h4v44h-4z" fill="#081f1d" /><rect x="39" y="74" width="12" height="19" rx="6" fill="#ff4e1f" /></g>
  </>],
  podcast: ["#5a27dd", <>
    {[8, 20, 34, 26, 44, 30, 18, 36, 22, 10].map((h, i) => <rect key={i} className="beat" x={4 + i * 8.4} y={36 - h / 2} width="5" height={h} rx="2.5" fill="#b79bff" />)}
    <Person x={42} y={80} s={1.2} top="#170742" /><path d="M29 82C27 60 57 60 55 82" fill="none" stroke="#ffd23e" strokeWidth="4" /><rect x="25" y="77" width="8" height="15" rx="4" fill="#ffd23e" /><rect x="51" y="77" width="8" height="15" rx="4" fill="#ffd23e" />
    <path d="M88 124 68 98" stroke="#fff" strokeWidth="3" /><rect x="60" y="88" width="11" height="17" rx="5.5" fill="#fff" transform="rotate(-38 65 96)" />
  </>],
  stage: ["#121224", <>
    <path className="sway" d="M45-6 88 124H2z" fill="#ffe9a8" opacity=".85" /><ellipse cx="45" cy="122" rx="43" ry="9" fill="#fff6d8" />
    <Person x={45} y={74} s={0.95} top="#e6213a" />
    {[4, 18, 32, 46, 60, 74, 88].map((x, i) => <circle key={x} cx={x} cy={138 + (i % 2) * 4} r="9" fill="#05050d" />)}
  </>],
  ugc: ["#ff8fae", <>
    <rect x="13" y="14" width="64" height="112" rx="9" fill="#1a0b12" /><rect x="17" y="19" width="56" height="102" rx="5" fill="#ffd9c4" />
    <Person x={42} y={66} s={1.15} top="#5dc7b3" hair="#5a2a18" /><g className="tip"><rect x="58" y="76" width="13" height="25" rx="3" fill="#ff4e1f" /><rect x="61" y="70" width="7" height="7" fill="#fff" /></g><path className="heart" d="M24 72c-3-5-10-1-7 4l7 7 7-7c3-5-4-9-7-4z" fill="#ff2e5f" />
    <rect x="22" y="27" width="34" height="7" rx="3.5" fill="#fff" />
  </>],
  news: ["#0a3aa8", <>
    <circle cx="66" cy="38" r="30" fill="#1c5cf0" /><path d="M36 38h60M66 8v60M45 18q21 14 42 0M45 58q21-14 42 0" stroke="#7fa9ff" strokeWidth="1.5" fill="none" />
    <Person x={36} y={62} s={1.15} top="#0b1430" move="talk" /><path d="m36 86 5 24h-10z" fill="#e6213a" />
    <path d="M0 108h90v13H0z" fill="#fff" /><path d="M0 108h26v13H0z" fill="#e6213a" /><circle className="blink" cx="13" cy="114.5" r="3.5" fill="#fff" />
  </>],
  pixar: ["#ffb545", <>
    <circle cx="66" cy="32" r="17" fill="#fff3c9" /><path d="M0 84q26-30 52-8t38-6v90H0z" fill="#ff7a45" /><path d="M0 112q34-26 90-2v50H0z" fill="#c93a4e" />
    <g className="hop"><rect x="22" y="66" width="30" height="42" rx="13" fill="#4fd0dc" /><circle cx="32" cy="81" r="6" fill="#fff" /><circle cx="43" cy="81" r="6" fill="#fff" /><circle cx="33" cy="82" r="2.8" fill="#12303a" /><circle cx="44" cy="82" r="2.8" fill="#12303a" /><path d="M32 93q6 6 12 0" stroke="#12303a" strokeWidth="2.2" fill="none" strokeLinecap="round" /></g>
  </>],
  three: ["#16131f", <>
    <defs><radialGradient id="ball" cx=".32" cy=".28"><stop stopColor="#fff" /><stop offset=".3" stopColor="#ff8a5c" /><stop offset="1" stopColor="#8d1230" /></radialGradient></defs>
    <circle className="hop" cx="34" cy="46" r="25" fill="url(#ball)" /><g className="bob"><path d="m58 72 22 11v26l-22 12-22-12V83z" fill="#4a3cf0" /><path d="m58 72 22 11-22 12-22-12z" fill="#a79fff" /><path d="M58 95v26l22-12V83z" fill="#2a1fb0" /></g>
  </>],
  disney: ["#2b2f9e", <>
    <path className="tip" d="M64 18a17 17 0 1 0 12 27 14 14 0 0 1-12-27z" fill="#ffe7a3" />
    {[[16, 22], [32, 44], [14, 58], [78, 66], [44, 16]].map(([x, y]) => <path key={x} className="twinkle" d={`m${x} ${y - 5} 1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z`} fill="#fff" />)}
    <path d="M45 86C34 76 18 76 6 82v40c12-6 28-6 39 4 11-10 27-10 39-4V82c-12-6-28-6-39 4z" fill="#fff4dc" /><path d="M45 86v40" stroke="#c98f4a" strokeWidth="2" /><path d="M14 93q12-4 23 2M14 103q12-4 23 2M53 95q11-6 23-2M53 105q11-6 23-2" stroke="#c98f4a" strokeWidth="2" fill="none" />
  </>],
  cardboard: ["#e9c492", <>
    <path d="M0 70 24 38l20 24 18-32 28 44v86H0z" fill="#c8935a" /><path d="M0 102q22-18 46-4t44-6v68H0z" fill="#a36d3b" />
    <g className="drive"><path d="M22 106V88l10-11h22l10 11h10v18z" fill="#7d4d25" /><path d="M35 82h16l6 7H29z" fill="#e9c492" /><circle cx="35" cy="107" r="7" fill="#4d2c12" /><circle cx="63" cy="107" r="7" fill="#4d2c12" /></g>
    <path d="M0 124h90M0 129h90M0 134h90" stroke="#875628" strokeWidth="1.5" strokeDasharray="3 2" />
  </>],
  clay: ["#f7c843", <><g className="squash">
    <path d="M45 34c20-3 33 14 31 34-2 13 5 22 1 36-4 15-20 18-33 17-15-1-31-1-32-18-1-13 6-19 4-33-2-20 10-33 29-36z" fill="#2fae8f" />
    <circle cx="34" cy="64" r="8.5" fill="#fffaf0" /><circle cx="57" cy="61" r="10" fill="#fffaf0" /><circle cx="36" cy="66" r="3.8" fill="#1c1a17" /><circle cx="58" cy="64" r="4.2" fill="#1c1a17" /><path d="M34 85q13 12 27-3-3 19-14 18T34 85z" fill="#8d1f2d" />
    <path d="M42 34q-6-12-14-9M50 33q4-13 13-9" stroke="#2fae8f" strokeWidth="7" strokeLinecap="round" fill="none" /><path d="M24 100q5 4 10 1M62 104q6 2 9-3" stroke="#218a70" strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </g></>],
  vector: ["#ff5a36", <>
    <circle cx="45" cy="70" r="37" fill="#ffd23e" /><g className="fly"><path d="M45 22c15 14 18 36 13 62H32c-5-26-2-48 13-62z" fill="#fff" /><circle cx="45" cy="52" r="8" fill="#1d4bff" /><path d="M32 66 17 92l16-6zM58 66l15 26-16-6z" fill="#1d4bff" /><path className="flame" d="M36 87h18l-9 28z" fill="#ff5a36" /></g>
  </>],
  mashup: ["#111", <>
    <path d="M0 0h90v24L0 38z" fill="#ffd23e" /><path d="M0 40 90 26v26L0 68z" fill="#5a27dd" /><path d="M0 70l90-16v28L0 98z" fill="#2fae8f" /><path d="M0 100l90-16v30L0 130z" fill="#e6213a" />
    <circle className="pulse" cx="68" cy="16" r="9" fill="#ff5a36" /><Person x={24} y={48} s={0.55} top="#ffd23e" /><path className="pulse" d="m52 72 14 7-14 8z" fill="#fff" /><path d="M12 108h40M12 115h26" stroke="#fff" strokeWidth="4" />
  </>],
  documentary: ["#0b0b0b", <>
    <path d="M0 26h90v90H0z" fill="#d9a066" /><circle className="sun" cx="62" cy="56" r="12" fill="#ffe9c9" /><path d="m0 92 24-32 18 22 16-14 32 30v18H0z" fill="#6d4630" /><path d="M0 104q40-14 90 2v10H0z" fill="#39241b" />
    <g className="walk"><path d="M27 92v14M27 95l-5 5M27 95l6 4" stroke="#120a07" strokeWidth="3" strokeLinecap="round" /><circle cx="27" cy="88" r="3.5" fill="#120a07" /></g>
  </>],
  vsl: ["#f1ede4", <>
    <Person x={45} y={44} s={1.35} top="#1d4bff" move="talk" /><path d="M10 96h70v10H10z" fill="#111" /><path className="blink" d="M20 109h50v10H20z" fill="#ff4e1f" /><path d="M8 128h74v3H8z" fill="#c9c2b2" /><path className="run" d="M8 128h74v3H8z" fill="#ff4e1f" /><circle className="dot" cx="52" cy="129.5" r="4" fill="#ff4e1f" />
  </>],
  song: ["#e01e6a", <>
    <g className="bob"><path d="M34 74V30l36-9v44" stroke="#fff" strokeWidth="6" fill="none" /><ellipse cx="26" cy="75" rx="11" ry="8" fill="#fff" /><ellipse cx="62" cy="66" rx="11" ry="8" fill="#fff" /></g>
    {[18, 30, 24, 38, 28, 16, 34, 22].map((h, i) => <rect key={i} className="beat" x={7 + i * 10} y={126 - h} width="6" height={h} fill="#ffd23e" />)}
  </>],
};

export default function Art({ name }) {
  const [ground, shapes] = art[name];
  return <svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style={{ background: ground }}>{shapes}</svg>;
}