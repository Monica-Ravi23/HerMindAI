# HerMindAI Backend

## Run the server

From this directory (with dependencies installed):

```powershell
# Create .env from example if needed (set DATABASE_URL for PostgreSQL)
copy .env.example .env

# Start the API
python -m uvicorn main:app --reload
```

API: http://localhost:8000  
Docs: http://localhost:8000/docs  

## First-time setup

```powershell
pip install -r requirements.txt
```

If you use a **virtual environment**, create it with your preferred Python (e.g. 3.11 or 3.12 if installed):

```powershell
py -3.12 -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

If you only have Python 3.14, install in that environment; newer pydantic/numpy may have wheels. If `pydantic-core` fails to install, install [Python 3.12](https://www.python.org/downloads/) and use a venv with it.

## Database

PostgreSQL must be running. Create a database and set `DATABASE_URL` in `.env`, e.g.:

- `postgresql+pg8000://postgres:postgres@localhost:5432/hermind_ai` (pg8000 = no build tools on Windows)

Tables are created on first run. Optional: seed a demo user:

```powershell
python -m scripts.seed_demo
# Login: demo@hermindai.com / demo123
```

## MongoDB (optional)

To connect MongoDB (e.g. for logs or extra collections):

1. Install MongoDB locally or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier).
2. In `.env` set:
   - `MONGO_URI=mongodb://localhost:27017` (local) or your Atlas connection string.
   - `MONGO_DB_NAME=hermind` (default).
3. Install deps: `pip install pymongo` (or use the project `requirements.txt` which includes it).
4. Restart the API; it will connect on startup and close on shutdown.

In code, use `from database.mongodb import get_mongo_db` and `db = get_mongo_db()` (returns `None` if `MONGO_URI` is not set). Primary app data remains in SQLite/PostgreSQL.
