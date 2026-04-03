# DeepWork Architecture 🏗️

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT (React + Vite)               │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            User Interface                           │   │
│  │   - Authentication Pages (Login/Signup)            │   │
│  │   - Focus Session Manager                          │   │
│  │   - Dashboard & Analytics                          │   │
│  │   - Sound Controls                                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │     State Management & Services                     │   │
│  │   - AuthContext (JWT Token)                        │   │
│  │   - API Service Layer (Axios)                      │   │
│  │   - Custom Hooks (useTimer)                        │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↓ HTTP/JSON ↓
┌─────────────────────────────────────────────────────────────┐
│              SERVER (Node.js + Express)                     │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           API Endpoints                             │   │
│  │   - /api/auth (signup, login, profile)            │   │
│  │   - /api/session (start, end, get)                │   │
│  │   - /api/analytics (get, dashboard)               │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │      Business Logic & Controllers                   │   │
│  │   - authController (user management)               │   │
│  │   - sessionController (session operations)         │   │
│  │   - analyticsController (stats & gamification)    │   │
│  └─────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │      Middleware & Utilities                         │   │
│  │   - Auth Middleware (JWT verification)            │   │
│  │   - XP Calculator (level, badges)                 │   │
│  │   - Error Handling                                │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↓ MongoDB Query ↓
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                       │
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────┐   │
│  │   Users      │  │   Sessions   │  │  Analytics    │   │
│  │  Collection  │  │ Collection   │  │ Collection    │   │
│  └──────────────┘  └──────────────┘  └───────────────┘   │
│                                                             │
│  ┌──────────────┐                                          │
│  │ Gamification │                                          │
│  │ Collection   │                                          │
│  └──────────────┘                                          │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow

```
User inputs credentials
        ↓
Frontend validation
        ↓
POST /api/auth/login
        ↓
Backend authController.login()
        ↓
Verify password (bcrypt)
        ↓
Generate JWT token
        ↓
Store token in localStorage
        ↓
Redirect to focus page
```

### 2. Focus Session Flow

```
User clicks "Start Focus"
        ↓
Frontend validates duration, environment, music
        ↓
POST /api/session/start
        ↓
Server creates session document
        ↓
Return session ID to frontend
        ↓
Frontend timer runs locally (client-side)
        ↓
Timer reaches 0 OR user clicks "End"
        ↓
POST /api/session/end
        ↓
Server marks session as completed
        ↓
Calculate XP earned
        ↓
Update user Analytics & Gamification
        ↓
Return XP & level info
        ↓
Update frontend with rewards
```

### 3. Analytics Calculation Flow

```
POST /api/session/end (completion)
        ↓
Calculate XP = (duration × 10) + bonus
        ↓
Update Analytics:
  - total_focus_time += duration
  - total_sessions += 1
  - average_session_duration = recalculate
  - current_streak check
        ↓
Update Gamification:
  - xp_points += earned_xp
  - level = floor(xp_points / 1000) + 1
  - Check badges earned
        ↓
Save all updates to MongoDB
        ↓
Return dashboard data
```

## Component Architecture

### Frontend Components Tree

```
App (Root)
├── AuthProvider (Context)
├── Navbar
│   ├── User Name Display
│   └── Logout Button
│
├── Home (Login/Signup Page)
│   └── Auth Form
│
├── Focus (Session Manager)
│   ├── Timer (Progress Ring)
│   ├── ModeSelector
│   │   ├── Environment Buttons
│   │   └── Music Type Buttons
│   ├── SoundControls
│   │   ├── Rain Volume Slider
│   │   ├── Music Volume Slider
│   │   └── Ambient Volume Slider
│   └── Control Buttons
│
└── Dashboard (Analytics View)
    ├── Gamification Card
    │   ├── Level Display
    │   ├── XP Points
    │   └── Badges List
    └── Analytics Card
        ├── Total Sessions
        ├── Focus Time
        ├── Streaks
        └── Average Duration
```

### Backend Route Structure

```
API Routes
├── /auth
│   ├── POST /signup
│   ├── POST /login
│   └── GET /profile (protected)
│
├── /session (protected)
│   ├── POST /start
│   ├── POST /end
│   ├── GET / (get all sessions)
│   └── GET /:id (get specific session)
│
└── /analytics (protected)
    ├── GET / (get analytics)
    ├── GET /dashboard
    └── POST /reset-streak
```

## Database Schema Relationships

```
User (1) ────── (Many) FocusSession
  │
  ├────── (1) Analytics
  │
  └────── (1) Gamification

FocusSession (1) ────── (1) SoundSetting
```

### ER Diagram

```
┌──────────────────────────────┐
│          USER                │
├──────────────────────────────┤
│ _id (PK)                     │
│ name                         │
│ email (Unique)               │
│ password (hashed)            │
│ created_at                   │
│ updated_at                   │
└──────────────────────────────┘
           ↓ 1:M
┌──────────────────────────────┐     ┌────────────────────┐
│     FOCUSSESSION             │────→│   SOUNDSETTING     │
├──────────────────────────────┤     ├────────────────────┤
│ _id (PK)                     │     │ rain_volume        │
│ user_id (FK)                 │     │ music_volume       │
│ duration                     │     │ ambient_volume     │
│ environment                  │     └────────────────────┘
│ music_type                   │
│ completed                    │
│ start_time                   │
│ end_time                     │
│ xp_earned                    │
└──────────────────────────────┘
           ↑ 1:1
    ┌──────┴──────┐
    ↓ 1:1         ↓ 1:1
┌─────────────┐  ┌──────────────────┐
│ ANALYTICS   │  │  GAMIFICATION    │
├─────────────┤  ├──────────────────┤
│ user_id(FK) │  │ user_id (FK)     │
│ total_...   │  │ xp_points        │
│ current_... │  │ level            │
│ longest_... │  │ badges (array)   │
└─────────────┘  └──────────────────┘
```

## State Management

### Frontend State

**AuthContext:**
```javascript
{
  user: {
    id: string,
    name: string,
    email: string
  },
  token: string,
  loading: boolean,
  error: string,
  isAuthenticated: boolean,
  signup: function,
  login: function,
  logout: function
}
```

**useTimer Hook:**
```javascript
{
  timeLeft: number,
  isRunning: boolean,
  minutes: number,
  seconds: number,
  progress: number,
  start: function,
  pause: function,
  reset: function
}
```

**Page State:**
- Focus: duration, sessionStarted, sessionId, environment, music_type, soundSettings
- Dashboard: analytics, gamification, loading, error

## API Middleware Chain

```
Request
  ↓
CORS Middleware
  ↓
Body Parser Middleware
  ↓
Route Matching
  ↓
Auth Middleware (if protected route)
  ↓ (Verify JWT token)
  ↓
Controller Logic
  ↓
Database Operations (via Mongoose)
  ↓
Response
  ↓
Client
```

## Security Architecture

1. **Authentication**: JWT token-based
   - Token stored in localStorage
   - Sent in Authorization header
   - Verified on protected routes

2. **Password Security**: bcryptjs hashing
   - 10 salt rounds
   - Never stored in plain text

3. **Database**: MongoDB Atlas
   - Whitelisted IPs
   - Connection pooling
   - Encrypted connections

4. **CORS**: Configured
   - Allows frontend origin
   - Credentials included

## Performance Considerations

1. **Frontend**: 
   - Vite for fast bundling
   - HMR for development
   - Code splitting for bundle optimization
   - API caching with axios

2. **Backend**:
   - Express middleware optimization
   - MongoDB indexes on frequently queried fields
   - Connection pooling

3. **Database**:
   - MongoDB Atlas cluster
   - Indexed user_id and email
   - Aggregation for analytics

## Scalability Path

**Phase 1** (Current):
- Single server instance
- Single MongoDB instance
- Direct API calls

**Phase 2**:
- Load balancer
- Multiple server instances
- Database replication

**Phase 3**:
- Caching layer (Redis)
- CDN for frontend assets
- Microservices architecture

---

**Architecture Version**: 1.0  
**Last Updated**: 2024-03-30
