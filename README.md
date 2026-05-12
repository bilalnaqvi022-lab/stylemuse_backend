# StyleMuse — Full Stack Setup Guide

## Architecture

```
stylemuse/           ← Flutter app (frontend)
stylemuse_backend/   ← Node.js + Express + MongoDB (backend)
```

---

## 🗄️ Backend Setup

### Prerequisites
- Node.js 18+ — https://nodejs.org
- MongoDB Community Server — https://www.mongodb.com/try/download/community
- (or use MongoDB Atlas free tier for cloud)

### 1. Install dependencies
```bash
cd stylemuse_backend
npm install
```

### 2. Configure environment
```bash
# The .env file is already created. Edit it:
nano .env   # or open in your editor
```

Key values to set:
```env
MONGODB_URI=mongodb://localhost:27017/stylemuse
JWT_SECRET=any_long_random_string_here
ANTHROPIC_API_KEY=sk-ant-api03-YOUR_ACTUAL_KEY
```

Get your Anthropic API key at: https://console.anthropic.com

### 3. Start MongoDB
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

### 4. Seed the database (12 outfits)
```bash
npm run seed
```

### 5. Start the backend
```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Backend runs at: **http://localhost:3000**
Health check: http://localhost:3000/health

---

## 📱 Flutter App Setup

### 1. Install dependencies
```bash
cd stylemuse
flutter pub get
```

### 2. Configure API URL
Open `lib/config/api_config.dart` and set the correct URL:

```dart
// Android Emulator → use 10.0.2.2 (maps to your machine's localhost)
static const String baseUrl = 'http://10.0.2.2:3000';

// iOS Simulator or Web → use localhost
static const String baseUrl = 'http://localhost:3000';

// Physical Android/iOS device → use your machine's local IP
// Find it: ipconfig (Windows) or ifconfig (Mac/Linux)
static const String baseUrl = 'http://192.168.1.xxx:3000';
```

### 3. Run the app
```bash
# Chrome (web)
flutter run -d chrome

# Android emulator
flutter run

# iOS simulator
flutter run
```

---

## 📡 API Reference

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login | No |
| GET | /api/auth/me | Get current user | Yes |
| PUT | /api/auth/profile | Update profile | Yes |
| GET | /api/outfits | Get all outfits | Optional |
| GET | /api/outfits/trending | Get trending outfits | Optional |
| GET | /api/outfits/saved | Get saved outfits | Yes |
| POST | /api/outfits/saved/:id | Save an outfit | Yes |
| DELETE | /api/outfits/saved/:id | Unsave an outfit | Yes |
| GET | /api/closet | Get closet items | Yes |
| POST | /api/closet | Add item to closet | Yes |
| DELETE | /api/closet/:id | Remove item | Yes |
| POST | /api/closet/:id/wear | Log a wear | Yes |
| GET | /api/calendar | Get calendar entries | Yes |
| POST | /api/calendar | Log outfit for date | Yes |
| DELETE | /api/calendar/:date | Remove calendar entry | Yes |
| POST | /api/ai/generate | Generate AI outfit | Yes |
| GET | /api/stats | Get wardrobe stats | Yes |

All authenticated requests require:
```
Authorization: Bearer <jwt_token>
```

---

## 🧪 Test the API manually

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"password123"}'

# Get outfits
curl http://localhost:3000/api/outfits

# Generate AI outfit (replace TOKEN with your JWT)
curl -X POST http://localhost:3000/api/ai/generate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"occasion":"Date Night","colorPreference":"Pink"}'
```

---

## 🔑 AI Outfit Generation

The AI uses **Claude claude-opus-4-20250514** (Anthropic).

1. Get a free API key: https://console.anthropic.com
2. Add it to `stylemuse_backend/.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-...
   ```
3. Restart the backend. AI generation will work automatically.

Without an API key the `/api/ai/generate` endpoint will return a 500 error. The Flutter app will show the error message gracefully.

---

## 🔧 Troubleshooting

**"Connection failed. Is the backend running?"**
→ Make sure `npm run dev` is running and check the API URL in `api_config.dart`

**"Cannot connect to MongoDB"**
→ Make sure MongoDB is running: `brew services list | grep mongo` (macOS)

**"AI generation failed"**
→ Check your `ANTHROPIC_API_KEY` in `.env`. Must start with `sk-ant-api03-`

**Android emulator can't reach backend**
→ Use `10.0.2.2` not `localhost` in `api_config.dart`

**Physical device can't reach backend**
→ Use your machine's local WiFi IP (not localhost). Both must be on same network.

---

## 📁 Project Structure

```
stylemuse_backend/
├── .env                    ← Environment variables (edit this)
├── server.js               ← Express app entry point
├── package.json
└── src/
    ├── config/db.js        ← MongoDB connection
    ├── middleware/
    │   ├── auth.js         ← JWT protection
    │   └── error.js        ← Global error handler
    ├── models/             ← Mongoose schemas
    │   ├── User.js
    │   ├── Outfit.js
    │   ├── ClosetItem.js
    │   ├── SavedOutfit.js
    │   └── CalendarEntry.js
    ├── controllers/        ← Business logic
    │   ├── authController.js
    │   ├── outfitController.js
    │   ├── closetController.js
    │   ├── calendarController.js
    │   ├── aiController.js
    │   └── statsController.js
    ├── routes/             ← Express routes
    └── utils/seed.js       ← Database seeder
```
