import React, { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";
import { predictYield } from "../data/agriculture";

const COLORS = ["#86efac","#4ade80","#22c55e","#16a34a"];

const scenarios = [
  { label: "Low Rainfall",  rainfall: 400,  fertilizer: 120, area: 1 },
  { label: "Average",       rainfall: 750,  fertilizer: 200, area: 1 },
  { label: "Good Season",   rainfall: 1000, fertilizer: 280, area: 1 },
  { label: "Excellent",     rainfall: 1200, fertilizer: 350, area: 1 },
];

export default function Prediction() {
  const [rainfall,   setRainfall]   = useState(750);
  const [fertilizer, setFertilizer] = useState(200);
  const [area,       setArea]       = useState(1);
  const [result,     setResult]     = useState(null);

  function handlePredict(e) {
    e.preventDefault();
    setResult(predictYield(rainfall, fertilizer, area));
  }

  const scenarioData = scenarios.map((s) => ({
    label: s.label,
    yield: predictYield(s.rainfall, s.fertilizer, s.area),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-green-900">Crop Yield Prediction</h1>
        <p className="text-green-600 text-sm mt-1">Enter field conditions to estimate yield</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6 space-y-6">
          <h2 className="font-semibold text-green-800">Input Parameters</h2>

          {/* Rainfall slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <label className="font-medium text-gray-700">🌧️ Annual Rainfall</label>
              <span className="text-green-700 font-semibold">{rainfall} mm</span>
            </div>
            <input type="range" min={100} max={2000} step={10}
              value={rainfall} onChange={(e) => setRainfall(+e.target.value)}
              className="w-full accent-green-600" />
            <div className="flex justify-between text-xs text-gray-400">
              <span>100 mm (Arid)</span><span>2000 mm (Heavy)</span>
            </div>
          </div>

          {/* Fertilizer slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <label className="font-medium text-gray-700">🧪 Fertilizer Applied</label>
              <span className="text-green-700 font-semibold">{fertilizer} kg/ha</span>
            </div>
            <input type="range" min={0} max={500} step={5}
              value={fertilizer} onChange={(e) => setFertilizer(+e.target.value)}
              className="w-full accent-green-600" />
            <div className="flex justify-between text-xs text-gray-400">
              <span>0 (None)</span><span>500 kg/ha</span>
            </div>
          </div>

          {/* Area slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <label className="font-medium text-gray-700">📐 Field Area</label>
              <span className="text-green-700 font-semibold">{area} ha</span>
            </div>
            <input type="range" min={0.5} max={50} step={0.5}
              value={area} onChange={(e) => setArea(+e.target.value)}
              className="w-full accent-green-600" />
            <div className="flex justify-between text-xs text-gray-400">
              <span>0.5 ha</span><span>50 ha</span>
            </div>
          </div>

          <button
            onClick={handlePredict}
            className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            🔮 Predict Yield
          </button>

          {/* Result */}
          {result !== null && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
              <p className="text-sm text-green-600 mb-1">Estimated Total Yield</p>
              <p className="text-4xl font-bold text-green-700">
                {result} <span className="text-lg font-normal">quintals</span>
              </p>
              <p className="text-xs text-gray-500 mt-2">
                ≈ {(result / area).toFixed(1)} q/ha &nbsp;·&nbsp; {(result * 100).toFixed(0)} kg total
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                {[
                  { label: "Rainfall",   value: `${rainfall} mm` },
                  { label: "Fertilizer", value: `${fertilizer} kg/ha` },
                  { label: "Area",       value: `${area} ha` },
                ].map((item) => (
                  <div key={item.label} className="bg-white rounded-lg p-2 border border-green-100">
                    <div className="font-semibold text-green-800">{item.value}</div>
                    <div className="text-gray-500">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Scenario comparison */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-6">
          <h2 className="font-semibold text-green-800 mb-4">Season Scenario Comparison (1 ha)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={scenarioData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0fdf4" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`${v} q`, "Yield"]} />
              <Bar dataKey="yield" radius={[6,6,0,0]} name="Yield (q/ha)">
                {scenarioData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-4 space-y-2">
            {scenarioData.map((s, i) => (
              <div key={s.label} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full inline-block" style={{ background: COLORS[i] }} />
                  <span className="text-gray-700">{s.label}</span>
                </div>
                <span className="font-semibold text-green-700">{s.yield} q/ha</span>
              </div>
            ))}
          </div>

          <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
            <strong>Note:</strong> This prediction uses a simplified mathematical model.
            For accurate predictions, consult your local Krishi Vigyan Kendra (KVK).
          </div>
        </div>
      </div>
    </div>
  );
}
