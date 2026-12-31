// The light version of the camera: a small drawing, shown while the 3D loads and on slow or reduced motion devices.
const holes = [0, 72, 144, 216, 288];

function Reel({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="92" fill="#f1e7ff" />
      {holes.map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 53} cy={Math.sin((a * Math.PI) / 180) * 53} r="21" fill="#2a1a4d" />)}
      <circle r="15" fill="#ffd392" />
    </g>
  );
}

export default function Still() {
  return (
    <svg viewBox="0 0 760 520" role="img" aria-label="Drawing of a purple film camera">
      <Reel x={185} y={112} />
      <Reel x={378} y={112} />
      <rect x="215" y="180" width="140" height="60" fill="#1d1233" />
      <rect x="100" y="215" width="360" height="230" rx="26" fill="#7a45ff" />
      <path d="M126 215h308a26 26 0 0 1 26 26v22H100v-22a26 26 0 0 1 26-26Z" fill="#9d75ff" />
      <rect x="130" y="290" width="170" height="112" rx="10" fill="#1d1233" />
      <circle cx="385" cy="345" r="38" fill="#ffd392" />
      <circle cx="385" cy="345" r="17" fill="#1d1233" />
      <rect x="130" y="445" width="300" height="24" rx="6" fill="#1d1233" />
      <rect x="460" y="268" width="26" height="136" fill="#4b26b5" />
      <rect x="486" y="280" width="74" height="112" fill="#1d1233" />
      <rect x="560" y="272" width="14" height="128" fill="#ffd392" />
      <rect x="574" y="264" width="62" height="144" fill="#2a1a4d" />
      <path d="M636 264l66-42v228l-66-42Z" fill="#3b2470" />
      <rect x="330" y="240" width="250" height="20" rx="10" fill="#d9c8ff" />
    </svg>
  );
}