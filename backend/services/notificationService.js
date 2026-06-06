const pool = require('../db');

async function sendNotification(data) {

    const tracker = await pool.query(
        'SELECT * FROM gps_trackers WHERE tracker_code=$1',
        [data.tracker_code]
    );

    if (!tracker.rows.length) {
        throw new Error('Tracker not found');
    }

    await pool.query(
        `
        INSERT INTO notifications
        (  
            tracker_id,
            message
        )      VALUES($1,$2)
        `,
        [
            tracker.rows[0].id,
            data.message
        ]
    );
}

module.exports = {
    sendNotification
};
