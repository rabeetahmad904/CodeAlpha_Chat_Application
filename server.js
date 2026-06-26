require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();

// 1. Enable Middleware Stack
app.use(cors());
app.use(express.static(path.join(__dirname, 'public'))); // Serves our frontend UI assets automatically

// 2. Wrap the Express App inside a Native Node HTTP Server
const server = http.createServer(app);

// 3. Initialize Socket.io on top of our HTTP Server
const io = new Server(server, {
  cors: {
    origin: '*', // Allows clients to connect from any local port or domain safely
    methods: ['GET', 'POST']
  }
});

// 4. Listen for WebSocket Connection Events
io.on('connection', (socket) => {
  console.log(`\x1b[36m%s\x1b[0m`, `[WebSocket] User connected: ${socket.id}`);

  // Event A: Listen for an incoming chat message from a specific client
  socket.on('chatMessage', (data) => {
    console.log(`[Message Received] from ${data.username}: ${data.message}`);
    
    // Broadcast the message payload out to EVERY connected user instantaneously
    io.emit('message', {
      username: data.username,
      message: data.message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  // Event B: Listen for disconnection cleanup
  socket.on('disconnect', () => {
    console.log(`\x1b[31m%s\x1b[0m`, `[WebSocket] User disconnected: ${socket.id}`);
  });
});

// 5. Spin Up Server Engine
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\x1b[35m%s\x1b[0m`, `[Chat Server] Real-time engine listening on port ${PORT}`);
});