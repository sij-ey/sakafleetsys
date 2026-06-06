const pool = require('../db');

exports.getVehicles =
async(req,res)=>{

    const result =
    await pool.query(
        `
        SELECT
            v.*,
            d.full_name,
            t.tracker_code

        FROM vehicles v

        LEFT JOIN drivers d
        ON d.id=v.driver_id

        LEFT JOIN gps_trackers t
        ON t.id=v.tracker_id
        `
    );

    res.json(result.rows);
};

exports.createVehicle =
async(req,res)=>{

    const {
        plate_number,
        model,
        driver_id,
        tracker_id
    } = req.body;

    const result =
    await pool.query(
        `
        INSERT INTO vehicles
        (
            plate_number,
            model,
            driver_id,
            tracker_id
        )
        VALUES($1,$2,$3,$4)
        RETURNING *
        `,
        [
            plate_number,
            model,
            driver_id,
            tracker_id
        ]
    );

    res.status(201)
    .json(result.rows[0]);
};

exports.getVehicleDetails = async (req, res) => {
  const { plate_number } = req.params;

  const result = await pool.query(
    "SELECT * FROM vehicles WHERE plate_number = $1",
    [plate_number]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  res.json({ vehicle: result.rows[0] });
};

exports.getVehicleLocation = async (req, res) => {
  res.json({
    speed: 60,
    location: "Nairobi CBD"
  });
};

exports.getVehicleRoutes = async (req, res) => {
  res.json([
    { location: "Westlands", timestamp: "10:00" },
    { location: "CBD", timestamp: "10:30" }
  ]);
};