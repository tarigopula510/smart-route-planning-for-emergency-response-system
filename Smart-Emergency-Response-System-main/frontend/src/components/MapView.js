import React from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet/dist/leaflet.css";
const incident = {
  lat: 17.402,
  lng: 78.487
};

const ambulances = [
  {
    id: "AMB-01",
    lat: 17.401,
    lng: 78.491
  }
];

const fireEngines = [
  {
    id: "FIRE-01",
    lat: 17.403,
    lng: 78.488
  }
];

const policeUnits = [
  {
    id: "POL-01",
    lat: 17.405,
    lng: 78.486
  }
];

function MapView() {
  return (
    <div>
      <MapContainer
        center={[17.3850, 78.4867]}
        zoom={15}
        style={{
          height: "500px",
          width: "100%",
          borderRadius: "10px"
        }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Emergency Location */}
        <Marker position={[17.3850, 78.4867]}>
          <Popup>
            🚨 Emergency Location
          </Popup>
        </Marker>

        {/* Safe Exit */}
        <Marker position={[17.3870, 78.4890]}>
          <Popup>
            ✅ Safe Exit
          </Popup>
        </Marker>

        {/* Hospital */}
        <Marker position={[17.3900, 78.4920]}>
          <Popup>
            🏥 Nearest Hospital
          </Popup>
        </Marker>
        
        <Marker position={[incident.lat, incident.lng]}>
          <Popup>
            🔥 Fire Incident
          </Popup>
        </Marker>

        {ambulances.map((ambulance) => (
          <Marker
            key={ambulance.id}
            position={[ambulance.lat, ambulance.lng]}
          >
            <Popup>
              🚑 {ambulance.id}
            </Popup>
          </Marker>
        ))}

        {fireEngines.map((engine) => (
          <Marker
            key={engine.id}
            position={[engine.lat, engine.lng]}
          >
            <Popup>
              🚒 {engine.id}
            </Popup>
          </Marker>
        ))}

        {policeUnits.map((police) => (
          <Marker
            key={police.id}
            position={[police.lat, police.lng]}
          >
            <Popup>
              🚓 {police.id}
            </Popup>
          </Marker>
        ))}

        {/* Fire Station */}
        <Marker position={[17.3820, 78.4840]}>
          <Popup>
            🚒 Fire Station
          </Popup>
        </Marker>

      </MapContainer>
    </div>
  );
}

export default MapView;