"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Engineering", value: 85 },
  { name: "Sales", value: 52 },
  { name: "Marketing", value: 38 },
  { name: "Product", value: 28 },
  { name: "HR", value: 15 },
  { name: "Finance", value: 12 },
  { name: "Other", value: 17 },
];

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#6b7280",
];

export default function DepartmentChart() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-zinc-100 h-80">
      <h3>Department Distribution</h3>
      <p className="text-sm mb-4 text-gray-500">Current workforce breakdown</p>

      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={100}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
