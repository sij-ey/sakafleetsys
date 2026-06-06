const axios = require('axios');

const vehicles = [
  {
    plate: 'KDA123A',
    lat: -1.2921,
    lng: 36.8219
  },
  {
    plate: 'KBB456B',
    lat: -1.3000,
    lng: 36.8000
  }
];

function randomOffset() {
  return (Math.random() - 0.5) * 0.01;
}

async function sendLocation(vehicle) {

  vehicle.lat += randomOffset();
  vehicle.lng += randomOffset();

  const payload = {
    plate_number: vehicle.plate,
    latitude: vehicle.lat,
    longitude: vehicle.lng,
    speed: Math.floor(Math.random() * 120)
  };

  try {
    await axios.post(
      'http://localhost:5000/api/location',
      payload
    );

    console.log('Sent:', payload);

  } catch (err) {
    console.error(err.message);
  }
}

setInterval(() => {
  vehicles.forEach(sendLocation);
}, 5000);