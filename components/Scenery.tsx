/** Original vector illustrations. Deterministic, so server and client markup match. */
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};

function Tree({ x, y, s, k }: { x: number; y: number; s: number; k: number }) {
  const tones = ["#5f8f5c", "#79a56b", "#4c7a55", "#94b87a"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0L-2-52h4L4 0z" fill="#6e5846" />
      {[[0, -92, 32], [-24, -68, 25], [24, -66, 26], [-8, -58, 25], [12, -106, 21]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={tones[(k + i) % 4]} />
      ))}
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={+(rnd(k * 9 + i) * 70 - 35).toFixed(1)} cy={+(-52 - rnd(k * 5 + i) * 62).toFixed(1)} r="4" fill="#b7d08f" opacity=".7" />
      ))}
    </g>
  );
}
function Pine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 0h6v-30h-6z" fill="#6e5846" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${-34 + i * 6} ${-18 - i * 26}L0 ${-66 - i * 26}L${34 - i * 6} ${-18 - i * 26}Z`} fill={i % 2 ? "#3f6d4f" : "#4d7d58"} />
      ))}
    </g>
  );
}
function Block({ x, w, h, floors, cols, wall, trim, glass = "#cfe2ee" }: { x: number; w: number; h: number; floors: number; cols: number; wall: string; trim: string; glass?: string }) {
  const fh = (h - 34) / floors;
  const cw = (w - 20) / cols;
  const y = 306 - h;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={wall} />
      <path d={`M${x + w} ${y}l22 14v${h - 14}h-22z`} fill="#263348" opacity=".28" />
      <rect x={x - 6} y={y - 8} width={w + 12} height="10" fill={trim} />
      {[...Array(floors)].map((_, f) => (
        <g key={f}>
          <rect x={x} y={y + 14 + f * fh + fh - 7} width={w} height="4" fill={trim} opacity=".75" />
          {[...Array(cols)].map((_, c) => (
            <g key={c}>
              <rect x={x + 14 + c * cw} y={y + 16 + f * fh} width={cw - 9} height={fh - 14} fill={glass} stroke={trim} strokeWidth="1.5" />
              <path d={`M${x + 14 + c * cw} ${y + 16 + f * fh + (fh - 14) / 2}h${cw - 9}M${x + 14 + c * cw + (cw - 9) / 2} ${y + 16 + f * fh}v${fh - 14}`} stroke={trim} strokeWidth="1" />
            </g>
          ))}
        </g>
      ))}
      <path d={`M${x + w / 2 - 17} 306v-30h34v30z`} fill="#263348" />
    </g>
  );
}

export function Campus() {
  return (
    <svg className="campus" viewBox="0 0 1600 339" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustration of a row of campus buildings among trees">
      {[20, 130, 238, 372, 470, 590, 720, 838, 960, 1075, 1210, 1330, 1450, 1570].map((x, i) => (
        <g key={x} opacity=".5"><Tree x={x} y={286} s={1.35 + rnd(i) * 0.6} k={i} /></g>
      ))}
      <Block x={-20} w={250} h={138} floors={2} cols={6} wall="#eef1f3" trim="#3d64a8" />
      <Block x={262} w={330} h={164} floors={4} cols={9} wall="#eadfbd" trim="#a7905c" />
      <Block x={652} w={300} h={206} floors={4} cols={7} wall="#3b68b4" trim="#f3f5f7" />
      <Block x={1010} w={210} h={232} floors={5} cols={5} wall="#d9925f" trim="#9c5638" glass="#5a4a4a" />
      <g>
        <path d="M1400 108a68 62 0 01136 0z" fill="#e7d9b3" stroke="#a7905c" strokeWidth="2" />
        <path d="M1466 24h4v24h-4z" fill="#a7905c" />
        <rect x="1284" y="112" width="340" height="194" fill="#dfb16a" />
        <path d="M1278 104h352v12h-352z" fill="#b07f3d" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${1300 + i * 54} 292v-108a18 24 0 0136 0v108z`} fill={i === 3 ? "#263348" : "#4a76a8"} stroke="#f6e3b8" strokeWidth="4" />
        ))}
      </g>
      <path d="M0 304C300 296 900 298 1600 304v14C1200 330 500 328 0 322z" fill="#dfe3e6" />
      <path d="M0 306h1600" stroke="#7fa06b" strokeWidth="7" />
      {[60, 250, 612, 985, 1250].map((x, i) => <Tree key={x} x={x} y={310} s={0.95 + rnd(i + 30) * 0.3} k={i + 20} />)}
      {[448, 632, 1236, 1268, 1590].map((x, i) => <Pine key={x} x={x} y={312} s={0.9 + rnd(i + 50) * 0.35} />)}
      {[...Array(46)].map((_, i) => (
        <circle key={i} cx={i * 36} cy="310" r={+(8 + rnd(i + 80) * 8).toFixed(1)} fill={i % 3 ? "#6f9b63" : "#8cb274"} />
      ))}
    </svg>
  );
}

export function Valley({ person = false, label }: { person?: boolean; label: string }) {
  return (
    <svg className="valley" viewBox={person ? "250 0 200 356" : "0 0 640 360"} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <linearGradient id={person ? "skyP" : "sky"} x2="0" y2="1"><stop stopColor="#bcd7e8" /><stop offset="1" stopColor="#f2f3ee" /></linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#${person ? "skyP" : "sky"})`} />
      <path d="M0 170L90 92l60 46 92-86 96 92 70-52 96 74 66-44 70 48v220H0z" fill="#9fb3c4" />
      <path d="M242 52l34 33-22 8-14-10-18 12-8-16zM408 92l24 18-20 8-12-8-12 0z" fill="#f4f7f8" />
      <path d="M0 214l120-64 110 58 130-56 140 60 140-56v204H0z" fill="#7391a0" />
      <path d="M0 250c160-34 300 16 640-20v130H0z" fill="#9cc3c4" />
      <path d="M0 284c140-40 260 8 380-10s180-28 260-12v98H0z" fill="#5d8659" />
      {[...Array(34)].map((_, i) => {
        const x = i * 20 - 6, h = 38 + rnd(i) * 34, y = 336 + rnd(i + 9) * 24;
        return <path key={i} d={`M${x - 14} ${y.toFixed(1)}l14-${h.toFixed(1)} 14 ${h.toFixed(1)}z`} fill={i % 2 ? "#3f6a48" : "#4f7d50"} />;
      })}
      {person && (
        <g>
          <path d="M282 356c0-62 14-96 66-100 52 4 68 38 68 100z" fill="#263348" />
          <path d="M334 238h30v24c-8 10-22 10-30 0z" fill="#c08f6d" />
          <ellipse cx="349" cy="212" rx="27" ry="34" fill="#d3a17d" />
          <path d="M320 214c-6-40 12-52 32-50 24 0 32 20 26 50-4-14-8-22-14-26-14 6-32 4-38 6-4 4-4 12-6 20z" fill="#1d1b20" />
        </g>
      )}
    </svg>
  );
}
