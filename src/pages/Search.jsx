import React, { useState } from "react";
import { districts, villages } from "../data/agriculture";

export default function Search() {
  const [query,            setQuery]            = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  const q = query.toLowerCase().trim();

  const filteredDistricts = districts.filter((d) =>
    d.name.toLowerCase().includes(q)
  );

  const villageResults = q.length > 1
    ? Object.entries(villages).flatMap(([dist, vs]) =>
        vs
          .filter((v) => v.toLowerCase().includes(q))
          .map((v) => ({ village: v, district: dist }))
      )
    : [];

  const districtDetail   = districts.find((d) => d.name === selectedDistrict);
  const districtVillages = selectedDistrict ? (villages[selectedDistrict] ?? []) : [];

  function handleDistrictClick(name) {
    setSelectedDistrict(selectedDistrict === name ? null : name);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-xl font-semibold text-gray-800">District & Village Search</h1>
        <p className="text-sm text-gray-400 mt-0.5">Maharashtra agricultural data</p>
      </div>

      {/* Search */}
      <input
        type="text"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setSelectedDistrict(null); }}
        placeholder="Search district or village..."
        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400 transition"
      />

      {/* Village results */}
      {villageResults.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Villages — &ldquo;{query}&rdquo;
          </p>
          <div className="flex flex-wrap gap-2">
            {villageResults.map(({ village, district }) => (
              <span
                key={`${district}-${village}`}
                className="text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md px-3 py-1 transition"
              >
                {village}
                <span className="text-gray-400 text-xs ml-1">· {district}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* District list */}
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          {q ? `Districts — "${query}"` : "All Districts"}
        </p>

        {filteredDistricts.length === 0 && (
          <p className="text-sm text-gray-400">No districts found.</p>
        )}

        <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
          {filteredDistricts.map((d) => (
            <button
              key={d.name}
              onClick={() => handleDistrictClick(d.name)}
              className={`w-full text-left px-5 py-4 flex items-center justify-between transition-colors ${
                selectedDistrict === d.name
                  ? "bg-green-50"
                  : "bg-white hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div>
                  <span className="font-medium text-gray-800 text-sm">{d.name}</span>
                  <div className="flex gap-2 mt-1">
                    {d.crops.map((c) => (
                      <span key={c} className="text-xs text-gray-400">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-right shrink-0">
                <div className="text-xs text-gray-400 hidden sm:block">
                  <div className="text-gray-600 font-medium">{d.rainfall} mm</div>
                  <div>rainfall</div>
                </div>
                <span className="text-xs text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded-md">
                  {d.soil}
                </span>
                <span className={`text-gray-300 text-lg transition-transform ${selectedDistrict === d.name ? "rotate-90" : ""}`}>›</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Village drawer for selected district */}
      {districtDetail && (
        <div className="border border-gray-100 rounded-xl p-5 bg-white">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-800">{districtDetail.name}</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                {districtDetail.soil} · {districtDetail.rainfall} mm rainfall
              </p>
            </div>
            <span className="text-xs text-gray-400">{districtVillages.length} villages</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {districtVillages.map((v) => (
              <span
                key={v}
                className="text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-md px-3 py-1.5"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
