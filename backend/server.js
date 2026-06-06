const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');

const locationRoutes = require('./routes/locationRoute');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Routes
app.use('/api', locationRoutes);
app.use('/api/drivers',require('./routes/driverRoutes'));
app.use('/api/trackers',require('./routes/trackerRoutes'));
app.use('/api/vehicles',require('./routes/vehicleRoutes'));
app.use('/api/tracking',require('./routes/trackingRoutes'));

// Create HTTP server
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

// Make io available in routes/controllers
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Socket connection
io.on('connection', (socket) => {
  console.log('Client connected');

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

// Start server
const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});