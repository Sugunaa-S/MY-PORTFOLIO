require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const Project = require('./models/Project');
const Message = require('./models/Message');
const defaultProjects = require('./data/projects');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ---- MongoDB connection (cached so it works on serverless hosts like Vercel) ----
let connecting;
async function connectDB() {
  if (!process.env.MONGODB_URI) return false;
  if (mongoose.connection.readyState === 1) return true;
  if (!connecting) {
    connecting = mongoose
      .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 })
      .then(() => true)
      .catch((err) => {
        console.error('MongoDB connection failed:', err.message);
        connecting = null;
        return false;
      });
  }
  return connecting;
}

// ---- API ----
// Projects: from MongoDB if available, otherwise fall back to bundled sample data
app.get('/api/projects', async (req, res) => {
  try {
    if (await connectDB()) {
      const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
      if (projects.length) return res.json(projects);
    }
    res.json(defaultProjects);
  } catch (err) {
    console.error(err);
    res.json(defaultProjects);
  }
});

// Contact form: stored in MongoDB
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  try {
    if (!(await connectDB())) {
      return res.status(503).json({ error: 'Database not configured. Set MONGODB_URI.' });
    }
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not save your message. Try again later.' });
  }
});

app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 })
);

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  connectDB().finally(() =>
    app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`))
  );
}

module.exports = app; // exported for Vercel serverless
