const pool = require('../db');

// Add location
exports.addLocation = async (req, res) => {
  const { plate_number, latitude, longitude, speed } = req.body;

  try {
    // Determine vehicle status
    let status = "active";

    if (speed === 0) {
      status = "parked";
    }

    if (speed > 100) {
      status = "overspeeding";
    }

    // Check if vehicle exists
    let vehicle = await pool.query(
      'SELECT * FROM vehicles WHERE plate_number = $1',
      [plate_number]
    );

    // Create vehicle if not found
    if (vehicle.rows.length === 0) {
      vehicle = await pool.query(
        `INSERT INTO vehicles (plate_number, status)
         VALUES ($1, $2)
         RETURNING *`,
        [plate_number, status]
      );
    } else {
      // Update vehicle status
      await pool.query(
        `UPDATE vehicles
         SET status = $1
         WHERE plate_number = $2`,
        [status, plate_number]
      );
    }

    const vehicle_id = vehicle.rows[0].id;

    // Insert location
    const locationResult = await pool.query(
      `INSERT INTO locations (vehicle_id, latitude, longitude, speed)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [vehicle_id, latitude, longitude, speed]
    );

    const payload = {
      plate_number,
      latitude,
      longitude,
      speed,
      status,
      timestamp: locationResult.rows[0].timestamp
    };

    // Emit socket event if io exists
    if (req.io) {
      req.io.emit('locationUpdate', payload);
    }

    res.status(201).json({
      message: 'Location saved',
      data: payload
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get latest location
exports.getLatestLocation = async (req, res) => {
  const { plate_number } = req.params;

  try {
    const result = await pool.query(
      `SELECT
          v.plate_number,
          v.status,
          l.latitude,
          l.longitude,
          l.speed,
          l.timestamp
       FROM locations l
       JOIN vehicles v
         ON l.vehicle_id = v.id
       WHERE v.plate_number = $1
       ORDER BY l.timestamp DESC
       LIMIT 1`,
      [plate_number]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Vehicle not found'
      });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};