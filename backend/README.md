# Todo App Backend

A Node.js + Express + MongoDB backend server for the Todo application.

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas account)

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up MongoDB

#### Option A: Local MongoDB

1. Install MongoDB on your system:
   - Windows: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - macOS: `brew install mongodb-community`
   - Linux: Follow [MongoDB Installation Guide](https://www.mongodb.com/docs/manual/installation/)

2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - macOS/Linux: `mongod` (or `brew services start mongodb-community` on macOS)

#### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/todoapp`)
4. Add your IP address to the whitelist

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and set your MongoDB connection string:

```env
MONGODB_URI=mongodb://localhost:27017/todoapp
PORT=5000
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp
PORT=5000
```

### 4. Run the Server

#### Development Mode (with auto-reload):
```bash
npm run dev
```

#### Production Mode:
```bash
npm run build
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Check if server is running

### Todos
- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a single todo by ID
- `POST /api/todos` - Create a new todo
  ```json
  {
    "title": "My new todo",
    "completed": false
  }
  ```
- `PUT /api/todos/:id` - Update a todo
  ```json
  {
    "title": "Updated todo",
    "completed": true
  }
  ```
- `DELETE /api/todos/:id` - Delete a todo

## Database Schema

### Todo Model
```typescript
{
  _id: ObjectId,
  title: string (required),
  completed: boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Troubleshooting

### MongoDB Connection Issues

1. **"MongoDB Connection Error"**
   - Make sure MongoDB is running (local) or your Atlas cluster is accessible
   - Check your connection string in `.env`
   - Verify network access (for Atlas, check IP whitelist)

2. **Port Already in Use**
   - Change the `PORT` in `.env` to a different port (e.g., 5001)

3. **Module Not Found Errors**
   - Run `npm install` again
   - Delete `node_modules` and `package-lock.json`, then run `npm install`

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts      # MongoDB connection
│   ├── models/
│   │   └── Todo.ts          # Todo schema/model
│   ├── routes/
│   │   └── todoRoutes.ts    # API routes
│   └── server.ts            # Express server setup
├── .env                     # Environment variables (create this)
├── .env.example            # Example environment variables
├── package.json
└── tsconfig.json
```

