const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIO = require('socket.io');
const axios = require('axios');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

app.use(cors());
app.use(express.json());

// Existing endpoints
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

// New Joke Generator endpoints
app.get('/api/joke/random', async (req, res) => {
  try {
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
    res.json({
      success: true,
      joke: `${response.data.setup} ${response.data.punchline}`,
      type: response.data.type,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch joke' });
  }
});

app.get('/api/advice/random', async (req, res) => {
  try {
    const response = await axios.get('https://api.adviceslip.com/advice');
    res.json({
      success: true,
      advice: response.data.slip.advice,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch advice' });
  }
});

app.get('/api/joke/programming', async (req, res) => {
  try {
    const response = await axios.get('https://official-joke-api.appspot.com/jokes/programming/random');
    res.json({
      success: true,
      jokes: response.data.map((j) => `${j.setup} ${j.punchline}`),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch programming jokes' });
  }
});

// WebSocket for real-time updates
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
