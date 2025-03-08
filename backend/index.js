const express = require('express');
const app = express();
require('dotenv').config();
require('./db');
const bodyParser = require('body-parser');
const cors = require('cors');

const PORT = process.env.PORT || 8080;

// Middlewares
app.use(bodyParser.json());
app.use(cors());

// Basic route
app.get('/', (req, res) => {
  res.send("hello");
});

// Auth routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/doctors', require('./routes/doctors'))
app.use('/api/bloodRequest', require('./routes/blood_request'))
app.use('/api/appointments', require('./routes/appointment'))
app.use('/api/sos', require('./routes/sos'))
app.use('/api/patient', require('./routes/patients'))

// Integrate Socket.io
const http = require('http');
const server = http.createServer(app); // Create an HTTP server with Express

const { Server } = require("socket.io");
const io = new Server(server, {
  cors: {
    origin: "*", // Update this in production to your frontend's domain
  },
});

// Handle socket connections for WebRTC signaling
io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  // When a client joins a room
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
    socket.broadcast.to(roomId).emit("user-joined", socket.id);
  });

  // Relay the offer to a specific client
  socket.on("offer", ({ to, offer }) => {
    io.to(to).emit("offer", { from: socket.id, offer });
  });

  // Relay the answer back to the caller
  socket.on("answer", ({ to, answer }) => {
    io.to(to).emit("answer", { from: socket.id, answer });
  });

  // Relay ICE candidates
  socket.on("ice-candidate", ({ to, candidate }) => {
    io.to(to).emit("ice-candidate", { from: socket.id, candidate });
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// Start the server using the HTTP server
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
