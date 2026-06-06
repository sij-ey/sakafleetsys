const pool = require('../db');

async function saveLocation(data){

    const tracker =
    await pool.query(
        `
        SELECT *
        FROM gps_trackers
        WHERE tracker_code=$1
        `,
        [data.tracker_code]
    );

    if(!tracker.rows.length){
        throw new Error('Tracker not found');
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
            data.latitude,
            data.longitude,
            data.speed
        ]
    );

    return true;
}

module.exports = {
    saveLocation
};