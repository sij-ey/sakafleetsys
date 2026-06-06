const pool = require('../db');

exports.getDrivers = async(req,res)=>{
    const result =
    await pool.query(
        'SELECT * FROM drivers ORDER BY id DESC'
    );

    res.json(result.rows);
};

exports.createDriver = async(req,res)=>{

    const {
        full_name,
        phone,
        license_number
    } = req.body;

    const result =
    await pool.query(
        `
        INSERT INTO drivers
        (
            full_name,
            phone,
            license_number
        )
        VALUES($1,$2,$3)
        RETURNING *
        `,
        [
            full_name,
            phone,
            license_number
        ]
    );

    res.status(201).json(result.rows[0]);
};