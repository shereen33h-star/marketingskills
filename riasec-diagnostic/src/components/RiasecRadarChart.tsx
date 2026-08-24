"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { RIASEC_META, RIASEC_ORDER, RiasecKey } from "@/lib/riasec";

interface Props {
  percent: Record<RiasecKey, number>;
}

export default function RiasecRadarChart({ percent }: Props) {
  const data = RIASEC_ORDER.map((key) => ({
    category: RIASEC_META[key].name.split(" ")[0],
    value: percent[key],
    fullMark: 100,
  }));

  return (
    <div className="w-full h-80 sm:h-96" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#cbd5e1" />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: "#334155", fontSize: 13, fontFamily: "inherit" }}
          />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
          <Radar
            name="ציון"
            dataKey="value"
            stroke="#4f5fd6"
            fill="#4f5fd6"
            fillOpacity={0.45}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
