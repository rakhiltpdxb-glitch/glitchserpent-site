import { riggingArt } from "./RiggingSketch";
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
  <>
    <g transform="translate(8 18) scale(.8)">
      <Crane />
    </g>
    <path
      d="M262 79h43v87h-43zM267 85h33v28h-33zM270 122h27m-27 6h27m-27 6h27m-27 6h27M294 79V39"
      fill={dark}
    />
    <path
      d="M250 65q-12 12 0 24m-8-33q-21 21 0 42m-8-51q-30 30 0 60"
      stroke={gold}
      strokeWidth="3"
    />
  </>,
  <>
    <Hook x={170} y={35} />
    <path
      d="M170 40 91 154h158L170 40M170 40 96 154m74-114 74 114"
      stroke={gold}
      strokeWidth="2"
    />
    <rect x="54" y="118" width="232" height="32" rx="8" fill={dark} />
    <path d="M65 126h210M65 142h210M86 118v32m168-32v32M89 121v29m162-29v29" />
  </>,
  <>
    <ellipse
      cx="169"
      cy="108"
      rx="143"
      ry="77"
      stroke={gold}
      strokeDasharray="6 5"
      strokeWidth="2"
    />
    <g transform="translate(47 37) scale(.72)">
      <Crane />
    </g>
    <path d="M53 165h235m-29-9 12-29 12 29zM271 136v10m0 3v3" stroke={gold} />
  </>,
  <>
    <g transform="translate(62 17) scale(.9)">
      <Crane />
    </g>
    <path
      stroke={gold}
      strokeWidth="3"
      d="M37 72h68a16 16 0 1 0-16-16M17 85h128a13 13 0 1 0-13-13M46 98h50a12 12 0 1 1-12 12"
    />
  </>,
  <>
    <path d="M64 66h145v97H64zM64 66l54-32h145v97l-54 32V66l54-32M64 163l54-32h145M118 131V34" />
    <path
      stroke={gold}
      strokeWidth="2"
      d="M64 177h145m-145-6v12m145-12v12m-158-114v97m-6-97h12m-12 97h12m218-20-55 33"
    />
  </>,
  <>
    <path
      d="M48 165h244L170 35zM170 35v130m0-14h14v14M84 165q0-15-12-25"
      strokeWidth="2"
    />
    <path
      d="M170 35 292 165M170 181h122m-122-7v14m122-14v14"
      stroke={gold}
      strokeWidth="3"
    />
  </>,
  <>
    <path
      d="M76 23h190m-176 0v110a40 40 0 0 0 80 0V70a40 40 0 0 1 80 0v98"
      stroke={gold}
      strokeWidth="3"
    />
    <Wheel x={130} y={133} r={36} />
    <Wheel x={210} y={70} r={36} />
    <path d="M210 23v47m-80 63v63m-9-10 9 10 9-10m102-28 9 10 9-10" />
  </>,
  <g transform="rotate(-14 170 100)">
    {Array.from({ length: 11 }, (_, i) => (
      <path
        key={i}
        d={`M${27 + 24 * i} 121q-9-20 17-44h25q-25 23-17 44z`}
        fill={dark}
      />
    ))}
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M${37 + 24 * i} 121q-9-20 17-44`} opacity=".55" />
    ))}
    <path
      d="M157 86q0-18 22-36m-14 41q5-17 44-26m-58 22-8-34"
      stroke={gold}
      strokeWidth="3"
    />
    <circle cx="172" cy="70" r="46" stroke={gold} strokeDasharray="5 5" />
  </g>,
  <g transform="rotate(-16 170 100)">
    {[8, 125, 242].map(x => (
      <g key={x} stroke={x === 125 ? gold : undefined}>
        <rect x={x} y="70" width="90" height="60" rx="30" />
        <rect x={x + 11} y="81" width="68" height="38" rx="19" />
      </g>
    ))}
    {[54, 171].map(x => (
      <rect key={x} x={x} y="94" width="118" height="12" rx="6" fill={dark} />
    ))}
    <path
      d="M125 65v-19m90 19v-19m-90 7h90m-82-5-8 5 8 5m74-10 8 5-8 5"
      stroke={gold}
    />
  </g>,
  <g transform="rotate(-14 170 100)">
    <path d="M32 65h110l22 29 2-29h142v74H32z" />
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
      <path
        key={i}
        d={`M32 ${80 + i * 7}h${i < 3 ? 118 + i * 4 : 276}${i < 3 ? "m" + (25 - i * 4) + " 0h133" : ""}`}
        opacity=".65"
      />
    ))}
    <path d="M32 72h108m29 0h139M32 132h276" strokeDasharray="4 4" />
    <path d="M142 65l22 29 2-29" stroke={gold} strokeWidth="3" />
    <circle cx="155" cy="78" r="43" stroke={gold} strokeDasharray="5 5" />
  </g>,
  <>
    <path d="M53 157h234v17H53zM95 157l24-84a53 53 0 0 1 102 0l24 84zM110 157l21-80a40 40 0 0 1 78 0l21 80" />
    <circle cx="170" cy="86" r="25" />
    <circle cx="170" cy="86" r="14" stroke={gold} strokeWidth="3" />
    <path
      d="M92 157h156l-10-7H102zM170 20v132M115 86h110"
      stroke={gold}
      strokeDasharray="4 3"
    />
  </>,
  <>
    <g transform="translate(0 58) scale(.68)">
      <Crane />
    </g>
    <path d="M235 189h90m-78 0 30-161 30 161-51-49 40-44-28-29 18-20M259 140l42-1-35-43h29l-17-32m-44 9h88l-44-24-44 24m8 0v13m72-13v13" />
    <path
      d="M314 86Q275 110 242 86Q205 52 125 40M237 160l-16 16h9l-7 14"
      stroke={gold}
      strokeWidth="2.5"
    />
  </>,
  <>
    <path
      fillRule="evenodd"
      fill="#19405e"
      d="M44 48h252v108H44zM247 102a28 28 0 1 0-56 0 28 28 0 1 0 56 0Z"
    />
    <path d="M170 35v134" strokeDasharray="5 4" />
    <g stroke={gold} strokeWidth="2">
      <circle cx="165.12" cy="102" r="10" />
      <path d="M165.12 85v34M148 102h34" />
    </g>
  </>,
  <g>
    <path
      d="M44 147H170V115H44Z M101 120L269 15L282 29L119 135Z M263 33V97l-5 7 5 9 5-9-5-7M21 192H299"
      fill={dark}
    />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${115 + i * 18} ${114 - i * 11}l19 7-1-18`} />
    ))}
    <rect x="35" y="149" width="158" height="37" rx="18" />
    {[55, 84, 113, 142, 171].map(x => (
      <Wheel key={x} x={x} y={168} r={12} />
    ))}
    <path stroke={gold} strokeDasharray="4" d="M112 114v78M263 114v78" />
    <path stroke={gold} d="M112 140h151m-8-6 8 6-8 6M120 134l-8 6 8 6" />
  </g>,
  <g>
    <circle cx="170" cy="102" r="80" fill="#224866" />
    <circle cx="170" cy="102" r="64" fill={dark} />
    <path d="M90 102h160m-8-5 8 5-8 5m-144-10-8 5 8 5" strokeDasharray="5 3" />
    <path
      d="M106 117h128m-7-5 7 5-7 5m-114-10-7 5 7 5m-7-11v19m128-19v19"
      stroke={gold}
      strokeWidth="2"
    />
    <path stroke={gold} d="M206 29l55-16h36M193 42l66 10h38" />
  </g>,
  <g>
    <Hook x={170} y={24} />
    <path d="M101 86l69-57 69 57M101 86v93h138V86ZM101 128h138M110 86v93m120-93v93M120 95h100v84H120z" />
    <path
      d="M101 86h138v8H101zM101 157h138v22H101Z"
      fill="#73571f"
      stroke={gold}
    />
    <path d="M137 153V126a12 12 0 0 1 24 0v27m18 0V126a12 12 0 0 1 24 0v27" />
    <circle cx={149} cy={108} r={6} />
    <circle cx={191} cy={108} r={6} />
  </g>,
  <g>
    <path d="M25 190L161 25l32 20L76 190M160 25l-6 28 37-7M170 40h41v101h-19V46" />
    <Wheel x={182} y={36} r={23} />
    <Hook x={202} y={158} />
    <path
      d="M216 58h40m-40 74h40m-11-74v74m-5-66 5-8 5 8m-10 58 5 8 5-8"
      stroke={gold}
      strokeWidth={2}
    />
  </g>,
  <g>
    <path
      d="M35 100h270v15H35zm19 15-16 26h32zM286 115l-16 26h32zM24 142h300"
      fill={dark}
    />
    <path
      d="M132 30v65l-6-9m6 9 6-9M54 195v-49l-5 8m5-8 5 8M286 171v-25l-5 8m5-8 5 8"
      stroke={gold}
      strokeWidth={3}
    />
    <path d="M54 94V60m0 9h232m0-9v34" strokeDasharray="5 4" />
  </g>,
  <g>
    <path
      d="M10 100h320M10 110h320M124 65h92v20h-92ZM153 20v45h34V20M78 85h184v14H78Z"
      fill={dark}
    />
    <path stroke={gold} strokeWidth="3" d="M170 16v38l-5-7m5 7 5-7" />
    <path d="M94 111l44 80h75l30-80" strokeDasharray="5 4" />
    <circle cx="173" cy="151" r="28" stroke={gold} />
    <circle cx="173" cy="151" r="20" stroke={gold} />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${30 + i * 9} 117l-16 29m${265 + i} -29 -16 29`} />
    ))}
  </g>,
  ...riggingArt,
];
export function Banner() {
  return (
    <svg
      className="library-crane"
      aria-hidden="true"
      viewBox="0 0 440 210"
      fill="none"
      stroke="#d1e6f6"
    >
      <Crane />
      <path stroke={gold} strokeWidth="2" d="M299 113l-57 44m57-44 57 44" />
      <rect x="210" y="157" width="178" height="36" rx="17" fill={dark} />
      <path d="M228 157v36m141-36v36m-126-36v36m112-36v36m-134-18h158m-70-18v-9h18v9M196 193h220" />
    </svg>
  );
}
export default function Diagram({
  index,
  position,
}: {
  index: number;
  position?: number;
}) {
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
      {position !== undefined && (
        <text x="14" y="32" stroke="none" fill={gold}>
          {String(position + 1).padStart(2, "0")}
        </text>
      )}
    </svg>
  );
}
