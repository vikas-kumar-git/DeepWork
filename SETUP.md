# DeepWork Setup Guide 🚀

## System Requirements

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher (or yarn)
- **MongoDB**: Local instance or MongoDB Atlas account
- **Operating Systems**: macOS, Linux, Windows

## Step-by-Step Installation

### 1. Prerequisites Setup

#### Install Node.js
- Download from https://nodejs.org (LTS recommended)
- Verify installation:
  ```bash
  node --version
  npm --version
  ```

#### Setup MongoDB

**Option A: Local MongoDB (macOS with Homebrew)**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env` file with connection string

### 2. Clone/Initialize Project

```bash
# Navigate to project
cd /Users/vikaskumar/Desktop/DeepWork

# View structure
ls -la
```

### 3. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/deepwork
# 
# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deepwork

# Start development server
npm run dev
```

**Expected Output:**
```
🚀 DeepWork Server running on http://localhost:5001
MongoDB Connected: localhost
```

### 4. Frontend Setup

```bash
cd ../client

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v4.3.9  ready in 234 ms

➜  Local:   http://localhost:3000/
```

### 5. Verify Setup

1. **Backend Health Check**
   ```bash
   curl http://localhost:5001/api/health
   # Response: {"status":"Server is running"}
   ```

2. **Frontend Access**
   - Open http://localhost:3000
   - Create account
   - Start focus session

## MongoDB Setup Details

### Local MongoDB (macOS)

```bash
# Start MongoDB
brew services start mongodb-community

# Check if running
brew services list

# Stop MongoDB
brew services stop mongodb-community

# Connect to MongoDB CLI
mongosh

# In mongosh, check databases
show dbs
use deepwork
show collections
```

### MongoDB Atlas Setup

1. Create cluster in Atlas console
2. Add IP to whitelist (or allow 0.0.0.0)
3. Create database user
4. Get connection string:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
   ```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/deepwork
JWT_SECRET=your_very_secret_key_change_this_in_production
PORT=5001
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5001/api
```

## Troubleshooting

### Port Already in Use

**Backend (5000):**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process (replace PID)
kill -9 <PID>
```

**Frontend (3000):**
```bash
# Find process using port 3000
lsof -i :3000

# Kill process (replace PID)
kill -9 <PID>
```

### MongoDB Connection Error

**Error:** `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
```bash
# Check if MongoDB is running
brew services list

# Start MongoDB
brew services start mongodb-community

# Or for MongoDB Atlas, check connection string in .env
```

### CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
The backend already has CORS enabled. Ensure:
1. Backend running on http://localhost:5001
2. Frontend running on http://localhost:3000
3. Vite proxy is configured correctly in vite.config.js

### Dependencies Installation Issues

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Starting Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

**Terminal 3 - MongoDB (if local):**
```bash
# Optional - only if using local MongoDB
mongosh
```

### Making Changes

1. **Backend Changes**: Automatic reload with nodemon
2. **Frontend Changes**: Automatic reload with Vite HMR
3. **Database Changes**: Need manual migration

## Testing the App

### 1. Sign Up
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Fill in name, email, password
4. Submit

### 2. Create Focus Session
1. Click "Start Focus Session"
2. Set duration (25 minutes recommended)
3. Select environment (rain/cafe/night)
4. Select music type (lofi/white noise)
5. Adjust sound volumes
6. Click "Start Focus Session"

### 3. View Dashboard
1. Click "Go to Dashboard"
2. View analytics and gamification stats
3. Monitor XP and level progress

## Project Structure Recap

```
DeepWork/
├── client/
│   ├── src/
│   │   ├── components/     # UI Components (Timer, Navbar, etc)
│   │   ├── pages/          # Page Components (Home, Focus, Dashboard)
│   │   ├── hooks/          # Custom Hooks (useTimer)
│   │   ├── context/        # Auth Context
│   │   ├── services/       # API Service Layer
│   │   └── App.jsx
│   ├── public/
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── config/             # Database Config
│   ├── controllers/        # Business Logic
│   ├── models/             # MongoDB Schemas
│   ├── routes/             # API Routes
│   ├── middleware/         # Auth Middleware
│   ├── utils/              # Helper Functions
│   ├── server.js
│   └── package.json
│
├── README.md
├── package.json
└── .gitignore
```

## Next Steps

1. ✅ Setup complete!
2. 🚀 Start building features
3. 📱 Consider mobile app with React Native
4. 🌐 Deploy to production
5. 🎵 Add actual audio files
6. 📧 Setup email notifications

## Production Deployment Checklist

- [ ] Update JWT_SECRET with strong key
- [ ] Setup MongoDB Atlas production cluster
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS for production domain
- [ ] Setup environment-specific .env files
- [ ] Enable API rate limiting
- [ ] Setup logging and monitoring
- [ ] Configure backup strategy
- [ ] Setup CI/CD pipeline
- [ ] Add authentication improvements (2FA, OAuth)

## Support & Resources

- MongoDB Docs: https://docs.mongodb.com
- Express Docs: https://expressjs.com
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev

---

**Happy Coding! 🚀 Build amazing focus sessions!**
