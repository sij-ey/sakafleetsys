🚗 SAKA Fleet System

Real-time fleet tracking MVP using simulated GPS data, REST API, and live map visualization.

✨ Overview

SAKA Fleet System is a lightweight fleet tracking MVP that simulates vehicle GPS movement, stores location data, and visualizes it on a live dashboard map.

Built to validate core tracking functionality before scaling into a full IoT fleet management system.

🚀 Features
📡 Simulated GPS data ingestion via API
🗄️ Store and retrieve vehicle locations
🗺️ Live map visualization (Leaflet.js)
🚙 Vehicle tracking dashboard
⚡ Real-time location updates (basic polling)
🧱 Tech Stack

Backend

Node.js
Express

Frontend

React
Leaflet.js

Database

PostgreSQL / MySQL

⚙️ Getting Started
1. Clone the repo
git clone https://github.com/sij-ey/sakafleetsys.git
cd sakafleetsys
2. Backend setup
cd backend
npm install
npm run dev
3. Frontend setup
cd frontend
npm install
npm run dev

🗺️ System Flow
GPS Simulator → API → Database → Frontend → Map UI
🎯 Purpose

Built as an MVP to demonstrate:

Vehicle tracking logic
API-driven GPS ingestion
Live map visualization
📈 Roadmap
WebSocket real-time tracking
Authentication system (JWT)
Multi-vehicle live updates
IoT GPS device integration
Geofencing & alerts
👨‍💻 Author

SIJEY OMOLLO

📄 License

This project is licensed under the MIT License.
