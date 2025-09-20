# Real-Time Polling Application

A full-stack polling system where users can create polls, vote, and see **real-time vote counts per option** using **Socket.IO**. Backend uses **Node.js**, **Express**, and **Prisma** with **PostgreSQL**.

---

## Features

- User registration and login (JWT-based authentication)  
- Create polls with multiple options  
- Users can vote only **once per poll**  
- Real-time vote updates for all connected clients using Socket.IO  
- REST API for fetching current poll results  
- Frontend-ready endpoint for live updates  

---

## Tech Stack

- **Backend:** Node.js, Express  
- **Database:** PostgreSQL, Prisma ORM  
- **Real-time updates:** Socket.IO  
- **Authentication:** JWT  
- **Environment variables:** dotenv  

---

## Prerequisites

- Node.js >= 18  
- PostgreSQL database running  
- npm or yarn  

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

## Install
## 2. Install dependencies

```bash
npm i
```

## 3. Configure environment variables
- PORT=8000
- DATABASE_URL=postgresql://username:password@localhost:5432/pollingdb
- SECRET_KEY=your_jwt_secret
- CORS=http://localhost:3000

### 4. Setup the database
- Run Prisma migrations: ```bash npx prisma migrate dev --name init
- Generate Prisma client: npx prisma generate
- Optional: view your database in Prisma Studio: npx prisma studio


# API Endpoints
## Authentication

### Register user   POST /api/v1/users/register
- Content-Type: application/json
- Body:
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
}

### Login user  POST /api/v1/users/login
- Content-Type: application/json
- Body:
{
    "email": "john@example.com",
    "password": "password123"
}

## Polls

### Create poll (requires auth)
- POST /api/v1/poll
- Content-Type: application/json
- Body:
{
    "question": "What is your favorite color?",
    "options": ["Red", "Blue", "Green"],
    "isPublished": true
}
- Get poll details  GET /api/v1/poll/:pollId

# Voting

- Cast a vote (requires auth) POST /api/v1/voting
- Content-Type: application/json
- Body:
{
    "pollId": 1,
    "pollOptionId": 2
}
- Get current vote results for a poll GET /api/v1/voting/:pollId/results
### Response Example: {
  "success": true,
  "pollId": 1,
  "results": [
    { "pollOptionId": 1, "text": "Red", "votes": 5 },
    { "pollOptionId": 2, "text": "Blue", "votes": 3 },
    { "pollOptionId": 3, "text": "Green", "votes": 0 }
  ]
}




