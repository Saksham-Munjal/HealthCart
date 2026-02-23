# HealthEcom

HealthEcom is a full-stack health e-commerce platform with a React frontend and a Express + MongoDB backend.

## Project Structure

healthecom/
├── healthlanding/ # React frontend
├── backend/ # Express + MongoDB backend

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or above)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (local or Atlas cloud)

---

🚀 Local Development Setup
1️⃣ Clone Repository
git clone https://github.com/Jabsz-Gaming-Studios-LLP/HealthEcom.git
cd HealthEcom
🛠 Backend Setup (Express + MongoDB)
Step 1: Navigate to backend
cd backend
Step 2: Install dependencies
npm install
Step 3: Create .env file inside backend/

Create a file named .env and add:

PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/healthlanding_page_db
JWT_SECRET=your_secure_random_secret_here

⚠️ Do NOT commit .env file to GitHub.

Step 4: Ensure MongoDB is running

Windows:

Open Services

Check “MongoDB Server”

Status should be Running

Step 5: Start backend
npm run dev

or

npm start

Backend runs on:

http://localhost:8080

Test:

http://localhost:8080
💻 Frontend Setup (React)
Step 1: Navigate to frontend
cd ../healthlanding
Step 2: Install dependencies
npm install
Step 3: Start development server
npm run dev

Frontend runs on:

http://localhost:5173
🗄 MongoDB Setup (Local)
Connect via Compass

Connection String:

mongodb://127.0.0.1:27017

Database Name:

healthlanding_page_db

Collections used:

users

products

orders

quotes

contacts

🌐 Available API Routes
/api/auth
/api/products
/api/orders
/api/users
/api/quotes
/api/contact

Example:

GET http://localhost:8080/api/products
🏗 Production Build
Frontend
cd healthlanding
npm run build
Backend
cd backend
node server.js
🔐 Environment Variables

Create .env.example inside backend:

PORT=8080
MONGO_URI=mongodb://127.0.0.1:27017/healthlanding_page_db
JWT_SECRET=your_secret_here

## 📘 Project Documentation

👉 [View Full Documentation](./documentation/HealthCart%20Documentation%20-%20Google%20Docs%20(1).pdf