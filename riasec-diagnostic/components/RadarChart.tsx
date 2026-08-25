"use client";

import {
  Radar,
  RadarChart as ReRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { CATEGORY_META, CATEGORY_ORDER, RiasecLetter } from "@/lib/categories";

type Props = {
  percents: Record<RiasecLetter, number>;
};

export default function RadarChart({ percents }: Props) {
  const data = CATEGORY_ORDER.map((letter) => ({
    letter,
    label: CATEGORY_META[letter].short,
    value: Math.max(0, percents[letter]),
  }));

  return (
    <div dir="ltr" className="w-full h-72 md:h-96">
      <ResponsiveContainer width="100%" height="100%">
        <ReRadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="#d9d2c2" />
          <PolarAngleAxis
            dataKey="label"
            tick={{ fill: "#26313f", fontSize: 13, fontFamily: "Heebo, sans-serif" }}
          />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="פרופיל תחומי עניין"
            dataKey="value"
            stroke="#e0a72c"
            fill="#e0a72c"
            fillOpacity={0.35}
            strokeWidth={2}
          />
        </ReRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
