# PathSarthi

PathSarthi is a roadmap planner for tech enthusiasts, offering personalized recommendations for hackathons, internships, and skill-building events.

## Project Structure

- `frontend/` – React Native (Expo) mobile app.
- `backend/` – Node.js + Express REST API.

## Quick Start

### Prerequisites
- Node.js ≥ 18
- npm or pnpm
- Expo CLI (`npm install -g expo-cli`)
- MongoDB (local or Atlas)

### Frontend
```bash
cd frontend
npm install
npm run start      # launches Expo Dev Tools
```

### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in MONGODB_URI & JWT_SECRET
npm run dev            # starts API with nodemon
```

Visit `GET /health` on http://localhost:5000 to verify the server is up.

---

Feel free to open issues or suggest improvements.
