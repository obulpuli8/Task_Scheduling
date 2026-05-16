# ⏱️ Timetable

A MERN stack task scheduling app — register, log in, and manage your daily tasks.

## Tech Stack

- **Frontend:** React 19, React Router v7, Vite, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas (Mongoose)
- **Auth:** JWT + bcryptjs

## Project Structure

```
timetable/
├── client/       # React + Vite frontend
│   └── src/
│       ├── api/        # Axios config
│       ├── components/ # UI components
│       ├── context/    # Auth & Task providers
│       └── pages/      # Landing, Auth, Dashboard
└── server/       # Express REST API
    ├── controllers/
    ├── middleware/
    ├── models/
    └── routes/
```

## Getting Started

### 1. Install dependencies

```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 2. Set up environment variables

Create `server/.env`:

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxx.mongodb.net/timetable?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 3. Run the app

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Visit **http://localhost:5173**

## API Routes

| Method | Route | Description | Auth |
|--------|-------|-------------|:----:|
| POST | `/api/auth/register` | Register | ❌ |
| POST | `/api/auth/login` | Login | ❌ |
| GET | `/api/auth/me` | Current user | ✅ |
| GET | `/api/tasks` | List tasks | ✅ |
| POST | `/api/tasks` | Create task | ✅ |
| PUT | `/api/tasks/:id` | Update task | ✅ |
| DELETE | `/api/tasks/:id` | Delete task | ✅ |


## License

MIT
