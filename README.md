# DeepWork 🧠

A production-level focus session tracking and gamification app. Build deep work habits with immersive environments, gamified progress, and analytics.

## Features ⭐

- **⏱️ Focus Sessions** - Customizable Pomodoro-style sessions
- **🎵 Immersive Environments** - Rain, Cafe, Night modes with ambient sounds
- **🎮 Gamification** - Earn XP, unlock badges, and level up
- **📊 Analytics** - Track focus time, streaks, and session history
- **🌐 User Authentication** - Secure login and signup
- **📈 Progress Dashboard** - Real-time stats and achievements

## Architecture 🏗️

### Full Stack Architecture
```
Frontend (React + Vite)
        ↓
Backend API (Node.js + Express)
        ↓
Database (MongoDB)
```

### Tech Stack
- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT
- **Styling**: CSS-in-JS (Inline styles)

## Project Structure 📁

```
DeepWork/
├── client/               # React Frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── context/      # React Context (Auth)
│   │   ├── services/     # API service layer
│   │   ├── App.jsx       # Root component
│   │   └── main.jsx      # Entry point
│   └── package.json
│
└── server/               # Node.js Backend
    ├── config/           # Database config
    ├── controllers/      # Business logic
    ├── models/           # MongoDB schemas
    ├── routes/           # API routes
    ├── middleware/       # Auth middleware
    ├── utils/            # Helper functions
    ├── server.js         # Express server
    └── package.json
```

## Getting Started 🚀

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Setup Backend

```bash
cd server
npm install
cp .env.example .env

# Edit .env with your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/deepwork
# JWT_SECRET=your_secret_key

npm run dev
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`
Backend API runs on `http://localhost:5001`

## API Endpoints 🔌

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Sessions
- `POST /api/session/start` - Start focus session
- `POST /api/session/end` - Complete session
- `GET /api/session` - Get all sessions
- `GET /api/session/:id` - Get session details

### Analytics
- `GET /api/analytics` - Get user analytics
- `GET /api/analytics/dashboard` - Get full dashboard
- `POST /api/analytics/reset-streak` - Reset streak

## Database Schema 🗄️

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  created_at: Date
}
```

### FocusSession
```javascript
{
  user_id: ObjectId,
  duration: Number (minutes),
  environment: String (rain/cafe/night),
  music_type: String (lofi/white noise/classical),
  completed: Boolean,
  start_time: Date,
  end_time: Date,
  sound_settings: {
    rain_volume: Number,
    music_volume: Number,
    ambient_volume: Number
  },
  xp_earned: Number
}
```

### Analytics
```javascript
{
  user_id: ObjectId,
  total_focus_time: Number,
  total_sessions: Number,
  sessions_completed: Number,
  current_streak: Number,
  longest_streak: Number,
  average_session_duration: Number
}
```

### Gamification
```javascript
{
  user_id: ObjectId,
  xp_points: Number,
  level: Number,
  badges: [{
    name: String,
    earned_at: Date
  }]
}
```

## XP & Gamification System 🎮

### XP Calculation
- Base: 10 XP per minute
- Bonus: 50% extra for completing session
- Example: 25-minute completed session = 375 XP

### Leveling
- Formula: `level = Math.floor(xp / 1000) + 1`
- Unlock new levels as you earn XP

### Badges
- **First Session** ⭐ - Complete your first session
- **Week Warrior** 🏆 - Complete 7 sessions
- **100 Sessions** 🎯 - Reach 100 completed sessions
- **Focus Master** 👑 - Earn 10,000+ XP
- **Unstoppable** 🔥 - 30-day streak

## Development Tips 💡

### Frontend Development
- Timer logic runs on client-side for responsiveness
- API calls handled via context + hooks
- State management with React Context API
- Responsive design with CSS-in-JS

### Backend Development
- All business logic centralized in controllers
- Middleware for authentication
- XP calculations in utils
- Analytics auto-updated on session completion

### Best Practices Implemented ✅
- JWT authentication with secure tokens
- Protected API routes
- Error handling and validation
- Modular code structure
- Separation of concerns

## Deployment 🌐

### Frontend Deployment
```bash
npm run build
# Deploy dist/ folder to Vercel/Netlify/AWS
```

### Backend Deployment
```bash
# Deploy to Heroku/AWS/DigitalOcean
# Update environment variables
# Ensure MongoDB is accessible
```

## Next Steps 🔮

- [ ] Add audio files for environments
- [ ] Implement notification system
- [ ] Add social features (sharing streaks)
- [ ] Create mobile app with React Native
- [ ] Add calendar view for analytics
- [ ] Implement email notifications
- [ ] Add dark mode toggle
- [ ] Create leaderboard system

## Contributing 🤝

Feel free to fork and submit PRs for improvements!

## License 📄

MIT License - See LICENSE file for details

---

**🧠 Build deep work habits. Track your progress. Level up your focus.**

Made with ❤️ for focused humans
