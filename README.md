NGO Marketplace

A full-stack MERN application that enables NGOs to redistribute surplus resources and allows individuals to donate transparently through a structured digital marketplace.

🌍 Overview

Many NGOs operate with surplus supplies while others face shortages. At the same time, donors lack visibility into NGO impact and donation transparency.

NGO Marketplace solves this by:

Enabling NGOs to list surplus items

Allowing NGOs to request resources from other NGOs

Providing a donation system for users

Tracking donation impact and activity scores

Creating role-based dashboards for USERS, NGOs, and ADMIN

🚀 Core Features
🔐 Authentication & Authorization

JWT-based secure login

Role-based access control (USER / NGO / ADMIN)

Protected API routes using middleware

🏢 NGO Marketplace

NGOs can list surplus items

Marketplace displays NGOs first, then users

Clickable profile access from marketplace

Clean, role-based dashboard UI

💰 Donation System

Users can browse NGOs

Donate to NGOs directly

Donation records stored in database

Automatic update of:

NGO total donations received

User total donations made

👤 Dynamic Profile System

Profile page varies by role

User profiles show:

Age

Profession

Total Donations Made

Activity Score

NGO profiles show:

Organization Type

Mission Statement

Total Requests Raised

Total Donations Received

Impact Score

📊 Dashboard

Sidebar-based navigation

Marketplace as default landing page

Surplus management page

Donation history page

Profile access from top navigation

🛠️ Tech Stack
Frontend

React (Vite)

React Router DOM

Axios

Context API

Modern responsive UI layout

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

Role-based Middleware

📂 Project Structure
ngo-marketplace/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   ├── config/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── layout/
    │   └── services/
    └── App.jsx
⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/YOUR_USERNAME/NGO_MARKETPLACE.git
cd NGO_MARKETPLACE
2️⃣ Backend Setup
cd backend
npm install
npm run dev

Create a .env file inside backend folder:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Backend runs at:

http://localhost:5000
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173
