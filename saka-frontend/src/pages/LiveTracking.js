import { useEffect,useState } from 'react';
import axios from 'axios';
import LiveMap from '../components/LiveMap';

export default function LiveTracking(){

 const [vehicles,setVehicles] =
 useState([]);

 const loadData = async()=>{

  const res =
  await axios.get(
  'http://localhost:5000/api/tracking/live'
  );

  setVehicles(res.data);
 };

 useEffect(()=>{

  loadData();

  const interval =
  setInterval(loadData,5000);

  return ()=>clearInterval(interval);

 },[]);

 return(

  <div>

   <h1>Live Tracking</h1>

   <LiveMap vehicles={vehicles}/>

  </div>
 );
}