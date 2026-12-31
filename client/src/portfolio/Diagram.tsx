import { ClipboardCheck, FileCheck2 } from "lucide-react";

const gold = "#ffc328";
const dark = "#0a2135";
function Hook({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-5 -26v-90M5 -26v-90M-10 -26h20v12l-6 6h-8l-6-6Z" fill={dark} />
      <path
        d="M-9 -18l7-7m-4 14L8-25m-5 15 6-6"
        stroke={gold}
        strokeWidth="4"
      />
      <path d="M0 -8v3a5 5 0 1 0 5 5" strokeWidth="3" />
    </g>
  );
}
function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g fill={dark}>
      {[1, 0.82, 0.52, 0.25].map(f => (
        <circle key={f} cx={x} cy={y} r={r * f} />
      ))}
      <circle
        cx={x}
        cy={y}
        r={r * 0.39}
        strokeWidth="3"
        strokeDasharray="2 5"
      />
    </g>
  );
}
function Crane() {
  return (
    <g fill={dark}>
      <path d="M29 158h131l9 15H29zM45 158v-21h53l10 18h-39M113 156v-29h19l14 29zM117 132h12l7 14h-19zM37 161v29h-8h17M154 161v29h-8h17M19 191h167" />
      {[65, 95, 125].map(x => (
        <Wheel key={x} x={x} y={177} r={14} />
      ))}
      <g transform="translate(79 139) rotate(-29)">
        <path d="M0 -10h110v20H0zM110 -7h75V7h-75zM185 -5h69v10h-69zM102 -12h8v24h-8zM178 -9h7V9h-7z" />
        <circle r="5" />
        <circle cx="254" r="7" />
      </g>
      <path d="M294 16v77m10-77v77" />
      <path d="M289 83h20v11l-10 9-10-9Z" fill={gold} />
      <path d="M299 103v5a5 5 0 1 0 5 5" strokeWidth="3" />
    </g>
  );
}
const art = [
  <>
    <Hook x={134} y={39} />
    <path d="M55 127 134 44 257 127M55 127 134 48 257 127M29 172h279v13H29zM37 178h262M65 172v-8h87v8M229 172v-8h44v8M172 139h60v10h-60M238 119v-13h25v13M230 132h42v32h-42z" />
    <rect x="41" y="125" width="141" height="39" rx="15" fill={dark} />
    <path d="M54 125v39m10-39v39m99-39v39m8-39v39M193 132h20v24h-20zM203 132v24" />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M69 ${130 + i * 4}h88`} />
    ))}
    <circle cx="251" cy="142" r="23" fill={dark} />
    <circle cx="251" cy="142" r="13" />
    <g stroke={gold} strokeWidth="2.5">
      <path strokeDasharray="5 4" d="M134 48v138" />
      <circle cx="134" cy="148" r="10" />
      <path d="M116 148h36m-18-18v36" />
    </g>
  </>,
  <>
    <Wheel x={318} y={83} r={74} />
    <path d="M210 0v38h130v13H225v43H116V51h94M117 59h96v27h-96M72 44h52v8H72zM78 52h40v57H78zM73 109h50v7H73zM87 116v33l-19 12h60l-19-12v-33M87 148h22M94 116v32M0 179h340" />
    <path
      d="M80 69l16-16m-16 38 36-36m-29 51 29-29m-8 29 8-8"
      stroke={gold}
      strokeWidth="8"
    />
    <path
      d="M24 162h153v16H24zM43 126v25l-5-7 5 7 5-7m104-18v25l-5-7 5 7 5-7"
      stroke={gold}
      strokeWidth="3"
    />
    {Array.from({ length: 34 }, (_, i) => (
      <path key={i} d={`M${i * 10} 180l-9 10`} opacity=".6" />
    ))}
  </>,
  <>
    <Crane />
    <path strokeDasharray="5 4" d="M96 126v68m203-73v73" />
    <path
      stroke={gold}
      strokeWidth="3"
      d="M96 150h203m-10-6 10 6-10 6m-183-12-10 6 10 6"
    />
  </>,
  <>
    {[78, 258].map((x, i) => (
      <g key={x}>
        <Hook x={x} y={i ? 106 : 36} />
        <path
          d={`M${x - 63} 159 L${x} ${i ? 111 : 41}l63 ${i ? 48 : 118}`}
          stroke={gold}
          strokeWidth="3"
        />
        <rect x={x - 70} y={159} width="140" height="18" rx="2" />
        <path d={`M${x - 70} 164h140m-140 8h140`} />
      </g>
    ))}
  </>,
  <>
    <g transform="translate(1 48) scale(.61)">
      <Crane />
    </g>
    <path d="M201 32h121v136H201zM210 44h45m-45 6h24m-24 12h103v97H210zM236 62v97m26-97v97m26-97v97M210 82h103m-103 19h103m-103 19h103m-103 19h103" />
    <path stroke={gold} d="M211 111h64V64" strokeDasharray="4 3" />
    <rect x="262" y="101" width="26" height="19" fill={gold} />
  </>,
  <>
    <path
      d="M115 145v-20c0-18-19-27-19-56a64 54 0 1 1 128 0c0 29-19 38-19 56v20h-22v-20c0-22 19-35 19-56a42 33 0 1 0-84 0c0 21 19 34 19 56v20zM108 130h36v40h-36zm68 0h36v40h-36zM87 140h21v20H87zm125 0h18v20h-18z"
      strokeWidth="2"
    />
    <path
      stroke={gold}
      strokeWidth="3"
      d="M144 142h32v16h-32zM87 135H71v30h16zM215 141l-3 11m10-11-6 18m12-18-6 18"
    />
    <FileCheck2
      x={252}
      y={71}
      width={56}
      height={56}
      stroke={gold}
      strokeWidth={1}
    />
  </>,
  <>
    <g transform="translate(0 88) scale(.51)">
      <Crane />
    </g>
    <g transform="translate(340 45) scale(-.51 .74)">
      <Crane />
    </g>
    <path d="M152 145v12l36-21v-9" stroke={gold} strokeWidth="3" />
    <path d="M129 169l78-44 6 11-78 44zM132 173l78-44" />
  </>,
  <>
    <g transform="translate(6 53) scale(.62)">
      <Crane />
    </g>
    <ClipboardCheck
      color="#e0eef8"
      x={208}
      y={39}
      width={112}
      height={122}
      strokeWidth={0.65}
    />
    <path d="M245 100l12 12 25-25" stroke={gold} strokeWidth="5" />
  </>,
];
export default function Diagram({ index }: { index: number }) {
  return (
    <svg
      className="lesson-art"
      viewBox="0 0 340 204"
      aria-hidden="true"
      stroke="#e0eef8"
      strokeWidth="1.35"
      strokeLinejoin="round"
      fill="none"
    >
      {art[index]}
      <text x="14" y="32" stroke="none" fill={gold}>
        0{index + 1}
      </text>
    </svg>
  );
}
