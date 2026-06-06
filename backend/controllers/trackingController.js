const pool = require('../db');

exports.receiveLocation =
async(req,res)=>{

 try{

  const {
   tracker_code,
   latitude,
   longitude,
   speed
  } = req.body;

  const tracker =
  await pool.query(
   `
   SELECT *
   FROM gps_trackers
   WHERE tracker_code=$1
   `,
   [tracker_code]
  );

  if(!tracker.rows.length){

   return res.status(404)
   .json({
    message:'Tracker not found'
   });
  }

  await pool.query(
   `
   INSERT INTO location_logs
   (
    tracker_id,
    latitude,
    longitude,
    speed
   )
   VALUES($1,$2,$3,$4)
   `,
   [
    tracker.rows[0].id,
    latitude,
    longitude,
    speed
   ]
  );

  res.json({
   success:true
  });

 }catch(err){

  console.log(err);

  res.status(500).json(err);
 }
};

exports.getLiveVehicles =
async(req,res)=>{

 const result =
 await pool.query(
 `
 SELECT

 v.id,
 v.plate_number,

 d.full_name,

 t.tracker_code,

 l.latitude,
 l.longitude,
 l.speed,
 l.created_at

 FROM vehicles v

 LEFT JOIN drivers d
 ON d.id=v.driver_id

 LEFT JOIN gps_trackers t
 ON t.id=v.tracker_id

 LEFT JOIN LATERAL(

  SELECT *

  FROM location_logs

  WHERE tracker_id=t.id

  ORDER BY created_at DESC

  LIMIT 1

 ) l ON true
 `
 );

 res.json(result.rows);
};

exports.getVehicleHistory =
async(req,res)=>{

 const { vehicleId } = req.params;

 const result =
 await pool.query(
 `
 SELECT

 l.*

 FROM location_logs l

 JOIN gps_trackers t
 ON t.id=l.tracker_id

 JOIN vehicles v
 ON v.tracker_id=t.id

 WHERE v.id=$1

 ORDER BY l.created_at DESC
 `,
 [vehicleId]
 );

 res.json(result.rows);
};