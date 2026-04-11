# Task Manager REST API

A simple and clean REST API built using Node.js, TypeScript, Express, and MongoDB (Mongoose).  
This project allows users to create, manage, update, and delete tasks with filtering, pagination, and validation.

---
1.Install Dependencies
  npm install
  ------------------------
2.Setup Environment Variables
  Create a .env file:
PORT=your_port
MONGO_URI=your_mongodb_uri
------------------------
3.Run the Project
Development Mode:
npm run dev
Production Mode:
npm run build
---------------------

## Tech Stack

- Node.js
- TypeScript (Strict Mode)
- Express.js
- MongoDB (Mongoose)
- dotenv

---

## Project Structure

Filtering, Sorting & Pagination
GET /api/tasks?status=todo
GET /api/tasks?priority=high
GET /api/tasks?status=in-progress&priority=medium
GET /api/tasks?tags=backend
GET /api/tasks?dueBefore=2026-12-31
GET /api/tasks?page=2&limit=10
GET /api/tasks?sortBy=createdAt&order=desc

Author
Malkhan Singh
