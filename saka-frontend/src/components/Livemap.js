import {
 MapContainer,
 TileLayer,
 Marker,
 Popup
} from 'react-leaflet';

export default function LiveMap({vehicles}){

 return(

 <MapContainer
  center={[-1.2921,36.8219]}
  zoom={12}
  style={{
   height:'600px'
  }}
 >

 <TileLayer
 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
 />

 {vehicles.map(vehicle=>(

 <Marker
 key={vehicle.id}
 position={[
  vehicle.latitude,
  vehicle.longitude
 ]}
 >

 <Popup>

  {vehicle.plate_number}

  <br/>

  {vehicle.full_name}

  <br/>

  {vehicle.speed} km/h

 </Popup>

 </Marker>

 ))}

 </MapContainer>

 );
}