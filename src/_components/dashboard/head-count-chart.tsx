"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Aug", value: 200 },
  { month: "Sep", value: 210 },
  { month: "Oct", value: 215 },
  { month: "Nov", value: 225 },
  { month: "Dec", value: 230 },
  { month: "Jan", value: 235 },
  { month: "Feb", value: 240 },
];

export default function HeadcountChart() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100 h-80">
      <h3 className="">Headcount Growth</h3>
      <p className="text-sm mb-4 text-gray-500">Last 7 months</p>

      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <XAxis dataKey="month" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#3b82f6"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
