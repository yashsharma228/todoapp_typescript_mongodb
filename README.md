# Todo App (React + TypeScript + Node.js + MongoDB)

# Live Video Link : https://www.dropbox.com/scl/fi/3ms3ohuoxluokpu5cxp0z/Screen-Recording-2025-11-16-235408.mp4?rlkey=6u2s4eahwiipngemwejh0zq5s&st=4fnzdgic&dl=0 

This is a simple full-stack Todo application.
The project uses React + TypeScript on the frontend and Node.js + Express + TypeScript on the backend, with MongoDB as the database.

The main goal of this project is to understand how a complete MERN-style app works using TypeScript in both frontend and backend.

## Features

* Add new todos
* Edit existing todos
* Mark todos as completed or pending
* Delete todos
* View all todos from the database
* Fully working REST API with MongoDB

---

## Tech Used

### Frontend

* React
* TypeScript
* Vite
* Fetch API
* CSS

### Backend

* Node.js
* Express
* TypeScript
* Mongoose
* MongoDB Atlas
* CORS

---

## **Project Structure**

```
todoApp/
│── backend/
│   ├── src/
│   │   ├── server.ts
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── config/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
│── client/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   ├── components/
│   ├── package.json
│   ├── tsconfig.json
│
└── README.md
```

---

## **How to Run the Project**

### **Backend Setup**

1. Open terminal in the backend folder

   ```
   cd backend
   ```
2. Install the required packages

   ```
   npm install
   ```
3. Create a `.env` file with:

   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```
4. Start the server

   ```
   npm run dev
   ```

### **Frontend Setup**

1. Open terminal in the client folder

   ```
   cd client
   ```
2. Install dependencies

   ```
   npm install
   ```
3. Start the frontend

   ```
   npm run dev
   ```

The app will run on something like:
**[http://localhost:5173](http://localhost:5173)**

---

## **API Endpoints**

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/todos     | Get all todos     |
| POST   | /api/todos     | Create a new todo |
| PUT    | /api/todos/:id | Update a todo     |
| DELETE | /api/todos/:id | Delete a todo     |

---

## **Why I Built This**

I created this project to practice:

* TypeScript in both frontend and backend
* Connecting Node.js API with MongoDB
* Building reusable React components
* Understanding full-stack workflow from UI → API → Database

