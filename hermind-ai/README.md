# HerMindAI

**Your AI companion for emotional wellness**

HerMindAI is a personalized emotional wellness assistant designed specifically for women. It helps users understand and improve their emotional wellbeing through AI-driven mood analysis, menstrual cycle awareness, diet recommendations, exercise plans, relaxation activities, mini-games, voice assistant support, and predictive personalized insights.

## Tech Stack

- **Frontend**: React Native (Expo), TypeScript, React Navigation
- **Backend**: Python FastAPI, JWT authentication
- **Database**: PostgreSQL
- **AI/ML**: Python ML models for personalized recommendations
- **Cloud**: AWS-ready (EC2, RDS, S3)

## Project Structure

```
hermind-ai/
├── frontend/          # React Native Expo app
├── backend/           # FastAPI backend
├── datasets/          # Kaggle/public datasets for training
├── docs/              # Documentation
├── deployment/        # AWS and Docker deployment configs
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 18+
- Python 3.10+
- PostgreSQL 14+
- Expo CLI (`npm i -g expo-cli`)

### Backend

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Edit .env with your DB URL and secrets
uvicorn main:app --reload
```

### Database

```bash
# Create database
createdb hermind_ai

# Run migrations (Alembic) or apply schema
cd backend && python -c "from database.init import init_db; init_db()"
```

### Frontend

```bash
cd frontend
npm install
npx expo start
```

### Docker (Local Development)

```bash
docker-compose up -d
# Backend: http://localhost:8000
# PostgreSQL: localhost:5432
```

## Environment Variables

See `backend/.env.example` and `frontend/.env.example` for required variables.

## API Documentation

When the backend is running: http://localhost:8000/docs

## Deployment

See `deployment/README.md` for AWS EC2, RDS, and S3 setup instructions.

## License

Proprietary - HerMindAI
