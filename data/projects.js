// Sample projects. Edit these, then run `npm run seed` to store them in MongoDB.
// Also used as a fallback when the database is empty or unreachable.
module.exports = [
  {
    title: 'Task Management App',
    description: 'Full-stack task manager with user authentication, CRUD operations and a responsive UI.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '',
    repoUrl: 'https://github.com/arjunkumar-dev/task-manager',
    order: 1
  },
  {
    title: 'Weather Dashboard',
    description: 'Search any city and see live weather and a 5-day forecast using a public weather API.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    liveUrl: '',
    repoUrl: 'https://github.com/arjunkumar-dev/weather-dashboard',
    order: 2
  },
  {
    title: 'Blog Platform',
    description: 'A simple blogging platform with markdown posts, comments and an admin panel.',
    tech: ['Django', 'PostgreSQL'],
    liveUrl: '',
    repoUrl: 'https://github.com/arjunkumar-dev/blog-platform',
    order: 3
  }
];
