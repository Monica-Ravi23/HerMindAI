# HerMindAI API Reference

Base URL: `http://localhost:8000` (or your deployment URL)

## Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/signup | Register with name, email, password. Returns `access_token`. |
| POST | /auth/login | Login with email, password. Returns `access_token`. |
| GET | /auth/profile | Current user (requires `Authorization: Bearer <token>`). |

## User & Personalization

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /user/personalization | Save personalization (age, sleep, stress, diet, etc.). |
| PUT | /user/personalization | Update personalization. |
| GET | /user/personalization | Get current user personalization. |

## Mood

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /mood | Log mood (mood, intensity, note, trigger, symptoms). |
| GET | /mood/history?days=30 | Mood history. |
| POST | /ai/analyze-mood | Analyze mood; returns diet, exercise, relaxation, game suggestions and insight. |

## AI

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /ai/coach | Send message to AI coach; returns empathetic response. |
| POST | /ai/voice-assistant | Send transcript; returns intent and spoken response. |

## Recommendations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /recommendations/diet?mood=neutral | Personalized diet suggestions. |
| GET | /recommendations/exercise?mood=neutral&energy=medium | Exercise suggestions. |
| GET | /recommendations/relax?mood=neutral&time_min=10 | Relaxation activities. |
| GET | /recommendations/games | Mini-game recommendations. |
| GET | /recommendations/daily-plan?mood=neutral | Daily plan (diet, exercise, relaxation, game). |

## Cycle

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /cycle/log | Log period (period_start, period_end?, cycle_length?, symptoms?, flow_level?, notes?). |
| GET | /cycle/history | Cycle entries. |
| GET | /cycle/predictions | Next period, ovulation, current phase. |
| GET | /cycle/insights | Phase insight, diet and exercise suggestions. |

## Progress

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /progress/dashboard?days=30 | Mind score, trend, forecast, suggestions. |
| GET | /progress/mind-score | Today's mind score. |
| GET | /progress/insights?days=30 | Wellness trend, emotional forecast, cycle insight. |

## Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Service health check. |

Interactive docs: `GET /docs` (Swagger UI).
