const pool = require('../db');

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