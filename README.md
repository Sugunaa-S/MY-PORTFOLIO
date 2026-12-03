# My Personal Portfolio Website 🌐

## About the Project

This is my personal portfolio website, created to showcase my skills, projects, and interest in web development.

I built this project to bring my work and technical skills together in one place. It includes sections for introducing myself, displaying my skills, showcasing projects, and allowing visitors to contact me.

While building this portfolio, I got practical experience working with both frontend and backend technologies.

## Technologies Used

- **HTML** – To create the structure of the website.
- **CSS** – To design the layout and make the website visually appealing.
- **JavaScript** – To add interactive features.
- **Node.js** – To handle the backend.
- **Express.js** – To manage server requests and API routes.
- **MongoDB** – To store project details and contact messages.
- **Mongoose** – To connect and work with MongoDB.
- **Git & GitHub** – For version control and project management.

## Features

- Personal introduction and About Me section.
- Skills section to highlight technical knowledge.
- Projects section to display my work.
- Contact form for visitors to send messages.
- Backend integration using Node.js and Express.
- MongoDB integration for storing project details and contact messages.
- Responsive and interactive website design.

## Project Structure

```text
MY-PORTFOLIO/
│
├── data/
│   └── projects.js
│
├── models/
│   ├── Message.js
│   └── Project.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
├── server.js
├── seed.js
├── vercel.json
├── .gitignore
└── .env.example
```

## How to Run the Project

1. Clone this repository:

```bash
git clone https://github.com/YOUR-USERNAME/MY-PORTFOLIO.git
```

2. Open the project folder:

```bash
cd MY-PORTFOLIO
```

3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file and add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

5. Add the sample project details to MongoDB:

```bash
npm run seed
```

6. Start the application:

```bash
npm start
```

7. Open your browser and visit:

```text
http://localhost:3000
```

## What I Learned

Working on this project helped me understand how frontend and backend technologies work together.

I gained practical experience with:
- Creating web pages using HTML and CSS.
- Adding interactivity using JavaScript.
- Building backend APIs using Node.js and Express.
- Connecting an application to MongoDB.
- Organizing project files and using GitHub.

This project is a part of my learning journey in web development, and I look forward to improving it by adding more features and working on new ideas.

---

**Thank you for visiting my repository!** 😊
