# Job Application Tracker

A full-stack web application that allows users to log in, track their job applications, and view basic application analytics.

This project was built to practice real-world full-stack development using React, Node.js, Express, and PostgreSQL.

---

## 🔹 What This Application Does

- Allows users to **log in securely**
- Lets users **add and view job applications**
- Shows **job application data** on a dashboard
- Provides **basic analytics** like total applications
- Ensures only logged-in users can access their data

---

## 🔐 Authentication

- JWT (JSON Web Token) based authentication
- Login API generates a token
- Protected APIs require a valid token
- Each user can only see their own data

---

## 🛠 Tech Stack

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt (password hashing)

### Frontend
- React
- Axios

### Tools
- Postman (API testing)
- Git & GitHub

---

## 📂 Project Structure

job-application-tracker/
├── backend/
│ ├── src/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── middleware/
│ │ └── server.js
│ ├── package.json
│ └── .env (not committed)
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.js
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ▶️ How to Run the Project Locally

### 1️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
Create a .env file inside the backend folder:

env
Copy code
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=job_tracker
JWT_SECRET=your_secret
Backend runs on:

arduino
Copy code
http://localhost:5000
2️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm start
Frontend runs on:

arduino
Copy code
http://localhost:3000
🔁 How the App Works (Simple Flow)
User logs in from the frontend

Backend verifies credentials and returns a JWT token

Frontend stores the token in state

Token is sent with API requests

Backend returns user-specific job data

Dashboard displays the jobs

📡 API Endpoints
Authentication
POST /api/auth/login

Jobs (Protected)
POST /api/jobs

GET /api/jobs

Analytics (Protected)
GET /api/analytics/summary

🧠 What I Learned From This Project
How JWT authentication works

How to protect backend routes

How frontend and backend communicate

How to manage auth state in React

How to debug real full-stack issues

👩‍💻 Author
Bhavana Pulla
GitHub: https://github.com/Bhavanapulla
LinkedIn: https://www.linkedin.com/in/bhavana-pulla-076862269/

yaml
Copy code

---

## ✅ What to do now

1. Save this as **`README.md`** in your project root  
2. Push it to GitHub:

```bash
git add README.md
git commit -m "Add clear project README"
git push
