const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

app.use(cors());
app.use(express.json());

app.get('/api/missions', (req, res) => {
  res.json([
    { id: 1, name: 'Rover Alpha', status: 'Active', launchDate: '2023-01-15', progress: 65 },
    { id: 2, name: 'Lander Beta', status: 'Active', launchDate: '2023-06-20', progress: 45 },
    { id: 3, name: 'Orbiter Gamma', status: 'Completed', launchDate: '2022-11-10', progress: 100 },
  ]);
});

app.get('/api/diagnostics', (req, res) => {
  res.json({ powerSystem: 98, communications: 95, navigation: 99, sensors: 92, wheels: 88, thermalControl: 96 });
});

app.get('/api/projects', (req, res) => {
  res.json([
    { id: 1, name: 'Deep Drilling Mechanism', status: 'In Progress', progress: 75, team: 8 },
    { id: 2, name: 'Communication Array Upgrade', status: 'Planning', progress: 25, team: 5 },
    { id: 3, name: 'Autonomous Navigation System', status: 'In Progress', progress: 60, team: 12 },
  ]);
});

io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});