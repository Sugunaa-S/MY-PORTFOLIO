require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const projects = require('./data/projects');

(async () => {
  if (!process.env.MONGODB_URI) {
    console.error('Set MONGODB_URI in your .env file first.');
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log(`Seeded ${projects.length} projects.`);
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
