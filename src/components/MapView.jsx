import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Fix leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const greenIcon = new L.Icon({
  iconUrl:       "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize:      [25, 41],
  iconAnchor:    [12, 41],
  popupAnchor:   [1, -34],
  shadowSize:    [41, 41],
});

function FlyTo({ lat, lng }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 9, { duration: 1 });
  }, [map, lat, lng]);
  return null;
}

export default function MapView({ districts, onSelect, selected }) {
  return (
    <MapContainer
      center={[19.5, 76.0]}
      zoom={7}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {selected && <FlyTo lat={selected.lat} lng={selected.lng} />}
      {districts.map((d) => (
        <Marker
          key={d.name}
          position={[d.lat, d.lng]}
          icon={greenIcon}
          eventHandlers={{ click: () => onSelect(d) }}
        >
          <Popup>
            <div style={{ fontSize: 13 }}>
              <strong>{d.name}</strong><br />
              Soil: {d.soil}<br />
              Rainfall: {d.rainfall} mm<br />
              Crops: {d.crops.join(", ")}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
