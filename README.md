Notes Saver — MERN Stack Project

A lightweight, fast, and clean full-stack Notes Management Application built using the MERN stack (MongoDB, Express, React, Node).
This app allows users to add, view, and delete notes, with data stored permanently in MongoDB.

Features

📝 Create Note – Add a note with title and content
📄 View Notes – Display all notes from MongoDB
❌ Delete Note – Remove notes instantly
🔄 Real-time UI – Changes appear without page refresh
🗄️ Persistent Data – Stored in MongoDB
⚡ Fast & Clean REST API – Built with Express
🌐 Modern UI – Built with React

Tech Stack

Frontend
React.js
Axios
HTML5, CSS3
JavaScript (ES6+)

Backend
Node.js
Express.js
Mongoose
CORS
dotenv

Folder Structure

notes-saver-app/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── models/
│   │   └── Note.js
│   └── routes/
│       └── noteRoutes.js
│
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── api.js
    │   ├── App.css
    │   └── index.js
    ├── package.json
    └── public/

DatabaseAPI Endpoints
Method	Endpoint	Description
GET	/api/notes	Get all notes
POST	/api/notes	Create a new note
DELETE	/api/notes/:id	Delete a note

MongoDB (Local or Atlas)

Setup Instructions

Follow these steps to run the project locally:

🔹 1. Clone the repository
git clone https://github.com/<your-username>/notes-saver-app.git
cd notes-saver-app

🔹 2. Install backend dependencies
cd backend
npm install

Create a .env file:
MONGO_URI=mongodb://127.0.0.1:27017/notes_saver
PORT=5000

Start backend:
npm start

Backend runs at:
👉 http://localhost:5000

🔹 3. Install frontend dependencies
cd ../frontend
npm install
npm start

Frontend runs at:
👉 http://localhost:3000

🎯 How It Works
Frontend sends API requests using Axios
Backend handles CRUD using Express
Notes are stored and retrieved from MongoDB
React updates UI dynamically using state hooks

🚀 Future Enhancements
✏️ Edit/Update Notes
🔍 Search & Filter Notes
🌓 Dark Mode
🔐 User authentication (JWT)
🌍 Deployment (Render + Netlify/Vercel)

🤝 Contributing
Feel free to fork the repo and submit pull requests!
