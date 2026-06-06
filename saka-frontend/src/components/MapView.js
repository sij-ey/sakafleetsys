import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function RecenterMap({ position }) {

  const map = useMap();

  map.setView(position);

  return null;
}

const MapView = ({ location }) => {

  if (!location) return null;

  const position = [
    parseFloat(location.latitude),
    parseFloat(location.longitude)
  ];

  return (
    <div className="
      rounded-2xl
      overflow-hidden
      h-[500px]
    ">

      <MapContainer
        center={position}
        zoom={13}
        style={{
          height: "100%",
          width: "100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <RecenterMap position={position} />

        <Marker position={position}>
          <Popup>
            {location.plate_number}
          </Popup>
        </Marker>

      </MapContainer>

    </div>
  );
};

export default MapView;