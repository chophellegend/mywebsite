const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize projects data
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack shopping cart with payment integration",
      tech: ["React", "Node.js", "MongoDB"],
      image: "🛒",
      github: "https://github.com/yourusername/ecommerce",
      live: "https://ecommerce-demo.com"
    },
    {
      id: 2,
      title: "Weather Dashboard",
      description: "Real-time weather app with 5-day forecast",
      tech: ["React", "Express", "OpenWeather API"],
      image: "🌤️",
      github: "https://github.com/yourusername/weather"
    },
    {
      id: 3,
      title: "Task Manager",
      description: "Kanban board with drag-and-drop functionality",
      tech: ["React", "Firebase", "Tailwind"],
      image: "📋",
      github: "https://github.com/yourusername/tasks"
    }
  ], null, 2));
}

// 📌 API Routes

// GET all projects
app.get('/api/projects', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  res.json(data);
});

// GET single project
app.get('/api/projects/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const project = data.find(p => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
});

// POST new project
app.post('/api/projects', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const newProject = {
    id: Date.now(),
    ...req.body
  };
  data.push(newProject);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.status(201).json(newProject);
});

// DELETE project
app.delete('/api/projects/:id', (req, res) => {
  let data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  data = data.filter(p => p.id !== parseInt(req.params.id));
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ message: 'Project deleted' });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`📩 New message from ${name} (${email}): ${message}`);
  res.json({ success: true, message: 'Message sent successfully!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});