# Personal Portfolio Website (Full-Stack)

- **Frontend:** HTML, CSS, JavaScript (`public/`)
- **Backend:** Node.js + Express (`server.js`)
- **Database:** MongoDB via Mongoose. Projects are read from it and contact messages are stored in it.
- **Deployment:** Vercel (`vercel.json`)

## 1. Personalise it
Replace "Your Name", email, links, skills and about text in `public/index.html`.
Edit your projects in `data/projects.js`.

## 2. Run locally
```bash
npm install
cp .env.example .env      # then put your MongoDB URI in .env
npm run seed              # loads projects into MongoDB
npm start                 # http://localhost:3000
```
Free database: create a cluster at https://www.mongodb.com/atlas, add a database user, allow network access `0.0.0.0/0`, and copy the connection string into `MONGODB_URI`.

## 3. Deploy on Vercel
1. Push this folder to a GitHub repository (`.env` is git-ignored).
2. Go to https://vercel.com, then **Add New → Project**, and import the repo.
3. Under **Environment Variables** add `MONGODB_URI`.
4. Click **Deploy**. Submit the live URL (and GitHub link) on the Thiranex portal.

## API
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/projects` | List projects |
| POST | `/api/contact` | Save a contact message |
| GET | `/api/health` | Status check |
