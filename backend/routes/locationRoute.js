const express = require('express');
const router = express.Router();
const {
  addLocation,
  getLatestLocation
} = require('../controllers/locationController');


router.post('/location', addLocation);
router.get('/location/:plate_number', getLatestLocation);
router.get('/analytics/average-speed', async (req, res) => {

  const result = await pool.query(`
    SELECT AVG(speed)
    FROM locations
  `);

  res.json(result.rows[0]);
});
router.get('/analytics/active-vehicles', async (req, res) => {

  const result = await pool.query(`
    SELECT COUNT(*)
    FROM vehicles
    WHERE status = 'active'
  `);

  res.json(result.rows[0]);
});

module.exports = router;