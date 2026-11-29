import React, { useState } from "react";
import { districts } from "../data/agriculture";
import MapView from "../components/MapView";

export default function MapPage() {
  const [selected, setSelected] = useState(districts[0]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-green-900">Maharashtra Agricultural Map</h1>
        <p className="text-green-600 text-sm mt-1">Click a marker to view district details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div
          className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-green-100 overflow-hidden"
          style={{ height: 480 }}
        >
          <MapView districts={districts} onSelect={setSelected} selected={selected} />
        </div>

        {/* Info panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-5">
            <h2 className="font-bold text-green-800 text-lg mb-3">📍 {selected.name}</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-green-50 pb-2">
                <span className="text-gray-500">Soil Type</span>
                <span className="font-medium">{selected.soil}</span>
              </div>
              <div className="flex justify-between border-b border-green-50 pb-2">
                <span className="text-gray-500">Avg Rainfall</span>
                <span className="font-medium">{selected.rainfall} mm</span>
              </div>
              <div>
                <span className="text-gray-500">Major Crops</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selected.crops.map((c) => (
                    <span key={c} className="bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-full font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* District list */}
          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-4">
            <h3 className="font-semibold text-green-800 text-sm mb-3">All Districts</h3>
            <ul className="space-y-1 max-h-64 overflow-y-auto">
              {districts.map((d) => (
                <li key={d.name}>
                  <button
                    onClick={() => setSelected(d)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selected.name === d.name
                        ? "bg-green-100 text-green-800 font-semibold"
                        : "hover:bg-green-50 text-gray-700"
                    }`}
                  >
                    {d.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
