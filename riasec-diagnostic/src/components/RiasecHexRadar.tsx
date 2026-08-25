import { DIMENSIONS, RIASEC_ORDER, RiasecKey } from "@/lib/dimensions";

interface Props {
  percent: Record<RiasecKey, number>;
}

const CX = 180;
const CY = 180;
const MAX_R = 140;
const RINGS = [0.25, 0.5, 0.75, 1];

function hexPoint(r: number, angleDeg: number): [number, number] {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

export default function RiasecHexRadar({ percent }: Props) {
  const gridPolygons = RINGS.map((ring) =>
    RIASEC_ORDER.map((_, i) => hexPoint(MAX_R * ring, i * 60).join(",")).join(" ")
  );

  const spokes = RIASEC_ORDER.map((_, i) => hexPoint(MAX_R, i * 60));

  const dataPoints = RIASEC_ORDER.map((key, i) => hexPoint(MAX_R * (percent[key] / 100), i * 60));
  const dataPolygon = dataPoints.map((p) => p.join(",")).join(" ");

  return (
    <svg width="100%" height="auto" viewBox="0 0 360 360" role="img" aria-label="גרף רדאר של תחומי העניין">
      {gridPolygons.map((pts, i) => (
        <polygon key={i} points={pts} fill="none" stroke="#2a3f5c" strokeWidth={1} />
      ))}

      {spokes.map(([x, y], i) => (
        <line key={i} x1={CX} y1={CY} x2={x} y2={y} stroke="#2a3f5c" strokeWidth={1} />
      ))}

      <polygon points={dataPolygon} fill="rgba(212,175,55,0.25)" stroke="#D4AF37" strokeWidth={2.5} />

      {RIASEC_ORDER.map((key, i) => {
        const [dx, dy] = dataPoints[i];
        const [lx, ly] = hexPoint(MAX_R + 34, i * 60);
        return (
          <g key={key}>
            <circle cx={dx} cy={dy} r={4.5} fill={DIMENSIONS[key].color} stroke="#0F1B2D" strokeWidth={1.5} />
            <text x={lx} y={ly} fill={DIMENSIONS[key].color} fontSize={14} fontWeight={700} textAnchor="middle">
              {key}
            </text>
            <text x={lx} y={ly + 16} fill="#9FB0C4" fontSize={11} textAnchor="middle">
              {percent[key]}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
