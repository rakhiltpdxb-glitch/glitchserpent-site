import React from "react";

const line = "#ffbf23";
const fill = "#153753";

function LinkPin({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={line} strokeWidth="2">
      <circle cx={x} cy={y} r="5" fill="#081e30" />
      <circle cx={x} cy={y} r="1" />
    </g>
  );
}

function Apex({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-3 -170V-22M3 -170V-22M-8 -22h16v7l-5 5h-6l-5-5Z" fill={fill} />
      <path
        d="M0 -10v2c-8 8 6 12 5 2M-5 -15l5-6m-1 9 6-7"
        stroke={line}
        strokeWidth="2.5"
      />
    </g>
  );
}

export function OffsetSketch({ position = 1 / 3 }: { position?: number }) {
  const x = 80 + 180 * position;
  return (
    <>
      <Apex x={x} y={32} />
      <path d={`M80 152L${x} 32L260 152`} strokeWidth="2.6" />
      <path
        d="M61 158H279v20H61zM61 162H279M61 174H279M71 158l9-12 9 12M251 158l9-12 9 12"
        fill={fill}
      />
      <LinkPin x={80} y={152} />
      <LinkPin x={260} y={152} />
      <g transform={`translate(${x} 0)`} stroke={line} strokeWidth="2">
        <path d="M0 35V182" strokeDasharray="4 5" />
        <circle cy={168} r={8} fill="#081e30" />
        <path
          d="M0 160a8 8 0 0 1 8 8H0v8a8 8 0 0 1-8-8H0Z"
          fill={line}
          stroke="none"
        />
      </g>
      <path
        d="M275 32h21m-21 120h21M285 32v120m-5-8 5 8 5-8M280 40l5-8 5 8"
        strokeDasharray="3 2"
      />
    </>
  );
}

export function SpreaderSketch({ slope = 0.8 }: { slope?: number }) {
  const top = 126 - 58 / slope;
  return (
    <>
      <Apex x={170} y={top} />
      <path
        d={`M112 126L170 ${top}L228 126M112 126v35m116-35v35`}
        strokeWidth={2.6}
      />
      <path d={`M170 ${top}V120`} strokeDasharray="4 4" />
      <path d="M102 123h136v12H102zM102 127h136M102 132h136" fill={fill} />
      <path
        d="M91 161h158v16H91zM91 165h158M91 173h158m-137-12v16m116-16v16"
        fill={fill}
      />
      <LinkPin x={112} y={126} />
      <LinkPin x={228} y={126} />
      <path
        d="M111 110h44l-8-6m8 6-8 6M229 110h-44l8-6m-8 6 8 6"
        stroke={line}
        strokeWidth={3}
      />
    </>
  );
}

// Illustrations 27–33 follow the existing library art index.
export const riggingArt = [
  <>
    <path d="M38 22H308M38 15H308M38 15v7m270-7v7M50 22v160" />
    <Apex x={170} y={75} />
    <path d="M170 75v87" strokeDasharray="4 4" />
    <path d="M85 160L170 75L255 160" strokeWidth="2.5" />
    <path d="M65 160h210v18H65zM65 165h210M65 174h210" fill={fill} />
    <path
      d="M285 75v85m-6-8 6 8 6-8m-12-69 6-8 6 8M277 75h17m-17 85h17"
      stroke={line}
      strokeWidth="2.5"
    />
    <path d="M170 75h105" strokeDasharray="4 4" />
  </>,
  <OffsetSketch />,
  <>
    <Apex x={170} y={35} />
    <path d="M110 155L170 35L230 115" strokeWidth="2.6" />
    <path
      d="M84 155h96v-40h76v65H84zM84 175h172M185 120h66v49h-66z"
      fill={fill}
    />
    <path
      d="M170 35V181M110 35V155M230 35V115M110 35H230"
      strokeDasharray="4 5"
    />
    <LinkPin x={110} y={155} />
    <LinkPin x={230} y={115} />
    <path
      d="M94 35v120m-5-7 5 7 5-7M89 42l5-7 5 7M246 35v80m-5-7 5 7 5-7M241 42l5-7 5 7"
      stroke={line}
      strokeWidth="2"
    />
  </>,
  <>
    <path
      d="M68 130l60-42h144l-60 42zM68 130v18h144l60-42V88M212 130v18M128 88v18l-60 42M128 106h144"
      fill={fill}
    />
    <path d="M68 130l204-42M128 88l84 42M170 109V28" strokeDasharray="4 4" />
    <Apex x={170} y={28} />
    <path d="M68 130L170 28L272 88M128 88L170 28L212 130" strokeWidth="2" />
    <path
      d="M68 130L170 28V109Z"
      stroke={line}
      strokeWidth="2.5"
      fill="#ffbf2315"
    />
    <path d="M68 158H212m-137-5-7 5 7 5m130-10 7 5-7 5M223 155l60-42" />
  </>,
  <>
    <Apex x={170} y={30} />
    <path d="M74 158L170 30L266 158" strokeWidth="2.6" />
    <path
      d="M170 30Q105 80 138 158M170 30Q235 80 202 158"
      stroke={line}
      strokeDasharray="5 4"
      strokeWidth="2.5"
    />
    <path d="M54 158h232v22H54zM54 163h232M54 175h232" fill={fill} />
    {[74, 138, 202, 266].map(x => (
      <LinkPin key={x} x={x} y={158} />
    ))}
  </>,
  <SpreaderSketch />,
  <>
    {[
      { x: 86, r: 30 },
      { x: 234, r: 60 },
    ].map(({ x, r }) => (
      <g key={x} transform={`translate(${x} 110)`}>
        <circle r={r} fill={fill} />
        <circle r={r - 7} />
        <path
          d={`M${-r - 5} 65V0A${r + 5} ${r + 5} 0 0 1 ${r + 5} 0V65`}
          stroke={line}
          strokeWidth={10}
        />
        <path
          d={`M${-r} 0h${2 * r}m-7-5 7 5-7 5M${-r + 7} -5l-7 5 7 5`}
          strokeWidth="2"
        />
      </g>
    ))}
  </>,
];
