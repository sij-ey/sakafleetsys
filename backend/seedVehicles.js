const pool = require('./db');

const vehicles = [
  {
    plate: 'KDA123A',
    driver: 'John Kamau'
  },
  {
    plate: 'KBB456B',
    driver: 'Mary Achieng'
  },
  {
    plate: 'KCC789C',
    driver: 'David Otieno'
  }
];

async function seed() {
  for (const v of vehicles) {
    await pool.query(
      `
      INSERT INTO vehicles
      (plate_number, driver_name)
      VALUES ($1, $2)
      ON CONFLICT (plate_number)
      DO NOTHING
      `,
      [v.plate, v.driver]
    );
  }

  console.log('Vehicles seeded');
  process.exit();
}

seed();