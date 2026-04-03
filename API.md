# API Documentation

## Base URL
- Development: `http://localhost:5001/api`
- Production: `https://api.deepwork.com/api`

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Sign Up
```
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (201):
{
  "message": "User created successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "507f1f77...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Get Profile
```
GET /auth/profile
Authorization: Bearer <token>

Response (200):
{
  "user": {
    "id": "507f1f77...",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-03-30T10:30:00Z"
  }
}
```

### Focus Sessions

#### Start Session
```
POST /session/start
Authorization: Bearer <token>
Content-Type: application/json

{
  "duration": 25,
  "environment": "rain",
  "music_type": "lofi",
  "sound_settings": {
    "rain_volume": 50,
    "music_volume": 50,
    "ambient_volume": 50
  }
}

Response (201):
{
  "message": "Focus session started",
  "session": {
    "id": "507f2f77...",
    "user_id": "507f1f77...",
    "duration": 25,
    "environment": "rain",
    "music_type": "lofi",
    "start_time": "2024-03-30T10:30:00Z"
  }
}
```

#### End Session
```
POST /session/end
Authorization: Bearer <token>
Content-Type: application/json

{
  "session_id": "507f2f77..."
}

Response (200):
{
  "message": "Session completed successfully",
  "session": {
    "id": "507f2f77...",
    "completed": true,
    "duration": 25,
    "xp_earned": 375,
    "end_time": "2024-03-30T10:55:00Z"
  },
  "rewards": {
    "xp": 375,
    "level": 2
  }
}
```

#### Get All Sessions
```
GET /session
Authorization: Bearer <token>

Response (200):
{
  "sessions": [
    {
      "id": "507f2f77...",
      "user_id": "507f1f77...",
      "duration": 25,
      "environment": "rain",
      "music_type": "lofi",
      "completed": true,
      "start_time": "2024-03-30T10:30:00Z",
      "end_time": "2024-03-30T10:55:00Z",
      "xp_earned": 375
    }
  ],
  "count": 1
}
```

#### Get Session Details
```
GET /session/:session_id
Authorization: Bearer <token>

Response (200):
{
  "session": {
    "id": "507f2f77...",
    "user_id": "507f1f77...",
    "duration": 25,
    "environment": "rain",
    "music_type": "lofi",
    "completed": true,
    "start_time": "2024-03-30T10:30:00Z",
    "end_time": "2024-03-30T10:55:00Z",
    "sound_settings": {
      "rain_volume": 50,
      "music_volume": 50,
      "ambient_volume": 50
    },
    "xp_earned": 375
  }
}
```

### Analytics

#### Get Analytics
```
GET /analytics
Authorization: Bearer <token>

Response (200):
{
  "analytics": {
    "total_focus_time": 125,
    "total_sessions": 5,
    "sessions_completed": 5,
    "current_streak": 3,
    "longest_streak": 5,
    "average_session_duration": "25.0"
  },
  "gamification": {
    "xp_points": 1875,
    "level": 2,
    "badges": [
      {
        "name": "first_session",
        "earned_at": "2024-03-28T10:30:00Z"
      },
      {
        "name": "week_warrior",
        "earned_at": "2024-03-29T10:30:00Z"
      }
    ]
  }
}
```

#### Get Dashboard
```
GET /analytics/dashboard
Authorization: Bearer <token>

Response (200):
{
  "dashboard": {
    "user_id": "507f1f77...",
    "analytics": {
      "total_focus_time": 125,
      "total_sessions": 5,
      "sessions_completed": 5,
      "current_streak": 3,
      "longest_streak": 5,
      "average_session_duration": "25.0",
      "last_session_date": "2024-03-30T10:55:00Z",
      "created_at": "2024-03-28T08:00:00Z"
    },
    "gamification": {
      "xp_points": 1875,
      "level": 2,
      "badges": [...]
    }
  }
}
```

#### Reset Streak
```
POST /analytics/reset-streak
Authorization: Bearer <token>

Response (200):
{
  "message": "Streak updated",
  "current_streak": 0
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid token"
}
```

### 403 Forbidden
```json
{
  "message": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "message": "Session not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

## XP Calculation Formula

```
Base XP = duration_minutes × 10
Bonus = completed ? (base_XP × 0.5) : 0
Total XP = base_XP + bonus

Example:
- 25 minute completed session = (25 × 10) + (250 × 0.5) = 375 XP
- 25 minute incomplete session = 25 × 10 = 250 XP
```

## Level Calculation Formula

```
Level = floor(xp_points / 1000) + 1

Examples:
- 0 XP = Level 1
- 500 XP = Level 1
- 1000 XP = Level 2
- 5000 XP = Level 6
```

## Badge Requirements

| Badge | Requirement |
|-------|-------------|
| First Session | Complete 1 session |
| Week Warrior | Complete 7 sessions |
| Focus Master | Earn 10,000+ XP |
| 100 Sessions | Complete 100 sessions |
| Unstoppable | 30-day streak |

---

Last Updated: 2024-03-30
