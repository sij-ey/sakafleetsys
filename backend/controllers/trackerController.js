const pool = require('../db');

exports.getTrackers =
async(req,res)=>{

    const result =
    await pool.query(
        'SELECT * FROM gps_trackers'
    );

    res.json(result.rows);
};

exports.createTracker =
async(req,res)=>{

    const {
        tracker_code,
        sim_number
    } = req.body;

    const result =
    await pool.query(
        `
        INSERT INTO gps_trackers
        (
            tracker_code,
            sim_number
        )
        VALUES($1,$2)
        RETURNING *
        `,
        [
            tracker_code,
            sim_number
        ]
    );

    res.status(201)
    .json(result.rows[0]);
};