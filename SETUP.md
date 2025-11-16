# Complete Setup Guide - Todo App with MongoDB

This guide will walk you through setting up both the frontend and backend for the Todo application.

## 📋 Prerequisites

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - Local MongoDB installation
  - MongoDB Atlas (free cloud database)

## 🚀 Quick Start

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Set Up MongoDB

#### Option A: Local MongoDB

1. **Install MongoDB:**
   - **Windows**: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - **macOS**: `brew install mongodb-community`
   - **Linux**: Follow [MongoDB Installation Guide](https://www.mongodb.com/docs/manual/installation/)

2. **Start MongoDB:**
   - **Windows**: Usually starts automatically as a service
   - **macOS/Linux**: Run `mongod` in terminal

#### Option B: MongoDB Atlas (Recommended for Beginners)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a free cluster (M0 Sandbox)
4. Create a database user (Database Access → Add New User)
5. Whitelist your IP address (Network Access → Add IP Address → Add Current IP Address)
6. Get your connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/todoapp`)

### Step 3: Configure Backend Environment

1. Create `.env` file in the `backend` directory:
   ```bash
   cd backend
   cp .env.example .env
   ```

2. Edit `.env` file:
   ```env
   # For local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/todoapp
   
   # For MongoDB Atlas (replace with your connection string):
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp
   
   PORT=5000
   ```

### Step 4: Start the Backend Server

```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on http://localhost:5000
```

### Step 5: Configure Frontend

1. Create `.env` file in the `client` directory (optional, defaults to localhost:5000):
   ```bash
   cd client
   ```

   Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### Step 6: Start the Frontend

Open a new terminal:

```bash
cd client
npm install  # If not already done
npm run dev
```

The frontend will start on `http://localhost:5173` (or similar port)

## 🧪 Testing the Setup

1. Open your browser to the frontend URL (usually `http://localhost:5173`)
2. Try adding a todo - it should save to MongoDB
3. Refresh the page - todos should persist
4. Check the backend terminal for API request logs

## 📁 Project Structure

```
todoApp/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts      # MongoDB connection
│   │   ├── models/
│   │   │   └── Todo.ts          # Todo schema
│   │   ├── routes/
│   │   │   └── todoRoutes.ts   # API endpoints
│   │   └── server.ts           # Express server
│   ├── .env                    # Environment variables
│   └── package.json
│
└── client/
    ├── src/
    │   ├── components/         # React components
    │   ├── services/
    │   │   └── api.ts          # API service functions
    │   └── App.tsx             # Main app component
    └── package.json
```

## 🔧 Troubleshooting

### Backend Issues

**"MongoDB Connection Error"**
- Check if MongoDB is running (for local installation)
- Verify your connection string in `.env`
- For Atlas: Check IP whitelist and database user credentials

**"Port 5000 already in use"**
- Change `PORT` in `backend/.env` to a different port (e.g., 5001)
- Update `VITE_API_URL` in `client/.env` to match

**"Cannot find module" errors**
- Run `npm install` in the `backend` directory
- Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Frontend Issues

**"Failed to load todos" error**
- Make sure the backend server is running
- Check that `VITE_API_URL` in `client/.env` matches your backend port
- Check browser console for CORS errors (shouldn't happen, but verify)

**CORS Errors**
- The backend already has CORS enabled
- If issues persist, check `backend/src/server.ts` CORS configuration

## 📚 API Documentation

### Base URL
- Development: `http://localhost:5000/api`

### Endpoints

#### Get All Todos
```http
GET /api/todos
```

#### Get Single Todo
```http
GET /api/todos/:id
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "My new todo",
  "completed": false
}
```

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

## 🎯 Next Steps

- Add user authentication
- Add categories/tags to todos
- Add due dates
- Add search and filter functionality
- Deploy to production (Heroku, Vercel, etc.)

## 📝 Notes

- The backend uses TypeScript with Express
- The frontend uses React with TypeScript
- Data persists in MongoDB
- All API calls use the Fetch API (no external libraries)

