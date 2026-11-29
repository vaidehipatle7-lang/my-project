import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from "recharts";
import {
  cropData, fertilizerData, soilData, irrigationData, monthlyRainfall,
} from "../data/agriculture";

const COLORS = ["#16a34a","#22c55e","#4ade80","#86efac","#bbf7d0","#15803d","#166534","#dcfce7"];

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-5">
      <h2 className="text-base font-semibold text-green-800 mb-4">{title}</h2>
      {children}
    </div>
  );
}

const stats = [
  { label: "Districts Covered",   value: "36",    icon: "🗺️" },
  { label: "Crop Varieties",      value: "120+",  icon: "🌾" },
  { label: "Avg Rainfall (mm)",   value: "812",   icon: "🌧️" },
  { label: "Farmers Registered",  value: "2,400+",icon: "👨‍🌾" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-green-900">Agricultural Dashboard</h1>
        <p className="text-green-600 text-sm mt-1">Maharashtra · District-wise data overview</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-green-100 shadow-sm p-4 flex items-center gap-4">
            <span className="text-3xl">{s.icon}</span>
            <div>
              <p className="text-xl font-bold text-green-800">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="🌾 Crop Production (000 tonnes)">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={cropData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
              <XAxis dataKey="crop" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="production" fill="#16a34a" radius={[4,4,0,0]} name="Production (000t)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="🌧️ Monthly Rainfall (mm)">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyRainfall}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="rainfall" stroke="#16a34a" strokeWidth={2} dot={{ r: 3 }} name="Rainfall (mm)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="🪨 Soil Type Distribution">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={soilData} dataKey="percentage" nameKey="type" cx="50%" cy="50%" outerRadius={80}
                label={({ percentage }) => `${percentage}%`} labelLine={false}>
                {soilData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend formatter={(v) => <span style={{ fontSize: 11 }}>{v}</span>} />
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="💧 Irrigation Methods">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={irrigationData} dataKey="percentage" nameKey="method" cx="50%" cy="50%"
                innerRadius={50} outerRadius={80}
                label={({ percentage }) => `${percentage}%`} labelLine={false}>
                {irrigationData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend formatter={(v) => <span style={{ fontSize: 11 }}>{v}</span>} />
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="🧪 Fertilizer Usage (000 tonnes)">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={fertilizerData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="type" tick={{ fontSize: 11 }} width={55} />
              <Tooltip />
              <Bar dataKey="usage" fill="#4ade80" radius={[0,4,4,0]} name="Usage (000t)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Table */}
      <Card title="📋 Crop Summary Table">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-green-700 border-b border-green-100">
                <th className="pb-2 font-semibold">Crop</th>
                <th className="pb-2 font-semibold">Area (000 ha)</th>
                <th className="pb-2 font-semibold">Production (000 t)</th>
                <th className="pb-2 font-semibold">Yield (q/ha)</th>
              </tr>
            </thead>
            <tbody>
              {cropData.map((c, i) => (
                <tr key={c.crop} className={i % 2 === 0 ? "bg-green-50" : ""}>
                  <td className="py-2 px-1 font-medium">{c.crop}</td>
                  <td className="py-2 px-1">{c.area}</td>
                  <td className="py-2 px-1">{c.production}</td>
                  <td className="py-2 px-1">{c.yieldVal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
