import type { Drawing } from "./lessons";

const gold = "#ffca45";
const teal = "#6ee5d6";
const dark = "#09243b";
const line = "#dbedff";

// Dimensions have open arrowheads at the two reference lines.
function Dimension({
  x,
  y,
  span,
  label,
  vertical = false,
}: {
  x: number;
  y: number;
  span: number;
  label: string;
  vertical?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${vertical ? -90 : 0})`}
      stroke={gold}
    >
      <path
        d={`M0 -7V7M${span} -7V7 M0 0H${span}M9 -4L0 0L9 4M${span - 9} -4L${span} 0l-9 4`}
      />
      <text
        x={span / 2}
        y={6}
        fill={gold}
        stroke={dark}
        strokeWidth={8}
        paintOrder="stroke"
        textAnchor="middle"
      >
        {label}
      </text>
    </g>
  );
}

function Plan() {
  return (
    <>
      <rect
        x="16"
        y="10"
        width="408"
        height="288"
        rx="10"
        stroke={gold}
        strokeDasharray="9 6"
      />
      <path
        d="M146 32V212H326A180 180 0 0 0 146 32Z"
        stroke="none"
        fill={teal}
        opacity=".06"
      />
      <path
        d="M146 32V212M146 212V281M326 212V281"
        strokeDasharray="6 4"
        strokeOpacity=".8"
      />
      <path
        d="M326 212A180 180 0 0 0 146 32"
        stroke={teal}
        strokeWidth="3"
        strokeDasharray="7 5"
      />
      <path d="M248 54l-20-2 11 16Z" stroke={teal} fill={teal} />
      <text x="224" y="134" fill={teal} stroke="none" textAnchor="middle">
        90°
      </text>
      <path d="M146 166a46 46 0 0 1 46 46" stroke={teal} />
      {[
        [146, 32],
        [326, 212],
      ].map(([x, y]) => (
        <g transform={`translate(${x} ${y})`} key={x} stroke={teal}>
          <rect x="-41" y="-15" width="82" height="30" rx="2" fill="#14404e" />
          <path d="M-39 -9H39M-39 9H39M-34 -15V15M34 -15V15M-26 -10V10M26 -10V10" />
          <circle r="5" fill={teal} />
        </g>
      ))}
      <g fill={teal} stroke="none">
        <text x="332" y="181">
          A · PICK
        </text>
        <text x="44" y="74">
          B · LAND
        </text>
      </g>
      <g fill={dark}>
        {[78, 210].map(x => (
          <g key={x} transform={`translate(${x} 212)`}>
            <path d="M-5 -46h10v92h-10Z" />
            {[-46, 46].map(y => (
              <g key={y} transform={`translate(0 ${y})`}>
                <rect x="-11" y="-11" width="22" height="22" rx="1" />
                <circle r="6" fill="#26516e" />
              </g>
            ))}
          </g>
        ))}
        <rect x="36" y="192" width="208" height="40" rx="5" />
        <path d="M58 193v38m148-38v38M102 192v40m8-40v40M65 200h25v24H65zM225 195h14v34h-14Z" />
        <circle cx="146" cy="212" r="25" />
        <path d="M97 196h62v32H97zM106 196v32m6-32v32" />
        <path
          d="M131 204h80v16h-80zM211 206h62v12h-62zM273 208h53v8h-53z"
          fill="#28506c"
        />
        <path
          d="M216 206v12m62-10v8M317 207v10"
          stroke={gold}
          strokeWidth="3"
        />
        <circle cx="326" cy="212" r="5" fill={gold} />
        <circle cx="146" cy="212" r="10" stroke={gold} />
        <path d="M131 212h30m-15-15v30" stroke={gold} strokeWidth="2" />
      </g>
      <text
        x="133"
        y="177"
        fill={gold}
        stroke={dark}
        strokeWidth="5"
        paintOrder="stroke"
      >
        O
      </text>
      <Dimension x={146} y={274} span={180} label="8.0 m" />
    </>
  );
}

function Elevation() {
  return (
    <>
      <path d="M12 256H426" strokeWidth="2" />
      <path
        d="M140 140V290M332 35V290M332 148H402M375 232H415"
        strokeDasharray="5 4"
        strokeOpacity=".65"
      />
      <g fill={dark}>
        <path d="M39 216v-8h151v-31h26l15 31v15H39ZM196 182h16l10 18h-26z" />
        <path d="M70 204v-27h55l19 27zM78 184h29v14H78zM145 205v-32h18l15 32zM150 179h9l8 17h-17Z" />
        {[48, 218].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-6 221H6v14H-6zM-3 235v12h6v-12M-11 247h22v4h-22z" />
            <rect x="-20" width="40" y="251" height="5" fill="#406485" />
          </g>
        ))}
        {[82, 112, 158, 188].map(x => (
          <g key={x} transform={`translate(${x} 233)`}>
            <circle r="14" />
            <circle r="10" />
            <circle r="5" strokeDasharray="2 2" strokeWidth="3" />
          </g>
        ))}
        <g transform="translate(92 191) rotate(-33.69)">
          <path
            d="M0 -10H126V10H0ZM126 -7H220V7H126ZM220 -5H288V5H220Z"
            fill="#254a66"
          />
          <path
            d="M120 -10V10M215 -7V7M279 -5V5"
            stroke={gold}
            strokeWidth="4"
          />
          <path d="M16 18h72v-5H16Z" />
          <circle r="5" />
          <circle cx="288.4" r="9" />
          <circle cx="288.4" r="4" />
        </g>
        <path d="M327 39v70m10-70v70M321 109h22v13l-8 8h-6l-8-8Z" />
        <path
          d="M323 118l7-8m-2 17 12-15m-4 13 5-6"
          stroke={gold}
          strokeWidth="4"
        />
        <path d="M332 130v5a6.5 6.5 0 1 0 6.5 6.5" strokeWidth="3" />
        <path d="M296 196l36-48 36 48" stroke={teal} strokeWidth="2.6" />
        <path d="M296 206v-10m72 10v-10" />
        <circle cx="296" cy="196" r="4" />
        <circle cx="368" cy="196" r="4" />
        <rect
          x="289"
          y="206"
          width="86"
          height="26"
          rx="2"
          stroke={teal}
          fill="#14404e"
        />
        <path d="M289 226h86m-77 0v6m68-6v6" stroke={teal} />
      </g>
      <text
        x="332"
        y="222"
        fontSize="15"
        textAnchor="middle"
        fill={teal}
        stroke="none"
      >
        2.00 t
      </text>
      <text
        x="131"
        y="167"
        fill={gold}
        stroke={dark}
        strokeWidth="4"
        paintOrder="stroke"
      >
        O
      </text>
      <Dimension x={140} y={281} span={192} label="8.0 m" />
      <Dimension x={401} y={256} span={108} label="4.5 m" vertical />
      <path
        d="M294 232h-12m6 0v24m-6 0h12m-9-18 3-6 3 6m-6 12 3 6 3-6"
        stroke={gold}
      />
      <text
        x="332"
        y="251"
        textAnchor="middle"
        fill={gold}
        stroke={dark}
        strokeWidth="4"
        paintOrder="stroke"
      >
        1.0 m
      </text>
    </>
  );
}

function Rigging() {
  return (
    <>
      <path
        d="M220 5v265M112 200v96M328 200v96M54 56H220M54 200h58"
        strokeDasharray="6 4"
        strokeOpacity=".65"
      />
      <path
        d="M214 0v16c-20 26 26 49 25 12l-7 6M226 0v16l-5 8"
        strokeWidth="3"
        fill={dark}
      />
      <rect
        x="212"
        y="33"
        width="16"
        height="25"
        rx="8"
        strokeWidth="3"
        stroke={teal}
      />
      <path d="M112 200L220 56l108 144" stroke={teal} strokeWidth="4" />
      <path
        d="M220 113a57 57 0 0 0 34.2-11.4"
        stroke={gold}
        strokeWidth="2.5"
      />
      <text x="227" y="140" stroke="none" fill={gold}>
        37°
      </text>
      <g fill={dark}>
        <path d="M100 214l6-17q6-11 12 0l6 17M316 214l6-17q6-11 12 0l6 17" />
        <circle cx="112" cy="200" r="4" />
        <circle cx="328" cy="200" r="4" />
        <rect
          x="91"
          y="214"
          width="258"
          height="48"
          rx="3"
          fill="#14404e"
          stroke={teal}
        />
        <path d="M91 253h258M100 253v9M340 253v9" stroke={teal} />
        <circle cx="220" cy="237" r="13" stroke={gold} strokeWidth="2" />
        <path
          d="M220 237v-13a13 13 0 0 1 13 13h-13v13a13 13 0 0 1-13-13Z"
          fill={gold}
          stroke="none"
        />
      </g>
      <text x="198" y="243" textAnchor="end" fill={gold} stroke="none">
        CG
      </text>
      <text x="254" y="244" fill={teal} stroke="none">
        2.00 t
      </text>
      <Dimension x={54} y={200} span={144} label="2.0 m" vertical />
      <Dimension x={112} y={285} span={216} label="3.0 m" />
    </>
  );
}

export default function LiftSketch({
  drawing,
  active,
}: {
  drawing: Drawing;
  active?: number;
}) {
  return (
    <svg
      className="lift-sketch"
      viewBox="0 0 440 310"
      role="img"
      aria-label={drawing.description}
      fill="none"
      stroke={line}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fontFamily="Inter, sans-serif"
      fontSize="19"
      fontWeight="700"
    >
      {drawing.view === "Plan" ? (
        <Plan />
      ) : drawing.view === "Elevation" ? (
        <Elevation />
      ) : (
        <Rigging />
      )}
      {active !== undefined &&
        drawing.points.map(({ pin, target }, i) => (
          <g
            key={i}
            stroke={i === active ? gold : line}
            strokeWidth={i === active ? 2.5 : 1.5}
          >
            <line
              x1={pin[0]}
              y1={pin[1]}
              x2={target[0]}
              y2={target[1]}
              strokeDasharray={i === active ? undefined : "4 4"}
            />
            <circle
              cx={target[0]}
              cy={target[1]}
              r={i === active ? 5 : 3}
              fill={dark}
            />
          </g>
        ))}
    </svg>
  );
}
