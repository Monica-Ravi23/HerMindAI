"""
HerMindAI Backend - FastAPI application entry point.
Production-ready AI-powered women's wellness API.
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

from api import auth, user, mood, cycle, recommendations, progress, ai
from database.init import init_db
from database.mongodb import close_mongo, get_mongo_db
from utils.config import get_settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize DB and resources on startup."""
    init_db()
    # Optional: connect to MongoDB if MONGO_URI is set
    try:
        db = get_mongo_db()
        if db is not None:
            db.command("ping")
    except Exception:
        pass
    yield
    close_mongo()


app = FastAPI(
    title="HerMindAI API",
    description="Your AI companion for emotional wellness",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

settings = get_settings()

# With allow_credentials=True, browser rejects "*". Use explicit origins when "*" is set (e.g. from .env).
_cors_origins = settings.CORS_ORIGINS
if "*" in _cors_origins or not _cors_origins:
    _cors_origins = [
        "http://localhost:8082",
        "http://localhost:3000",
        "http://localhost:19006",
        "http://127.0.0.1:8082",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:19006",
    ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"],
)


@app.exception_handler(RequestValidationError)
def validation_exception_handler(request, exc: RequestValidationError):
    """Return 422 with a single clear message so the client can show it in the UI."""
    errors = exc.errors()
    messages = []
    for e in errors:
        msg = e.get("msg")
        if isinstance(msg, str):
            if msg.startswith("Value error,"):
                msg = msg.replace("Value error,", "").strip()
            messages.append(msg)
        else:
            messages.append(str(msg))
    detail = ". ".join(messages) if messages else "Validation failed"
    return JSONResponse(status_code=422, content={"detail": detail})


@app.exception_handler(Exception)
def global_exception_handler(request, exc):
    """Return JSON 500 with CORS headers so the browser shows the error instead of CORS block."""
    import traceback
    traceback.print_exc()
    origin = request.headers.get("origin") or _cors_origins[0] if _cors_origins else "*"
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc) or "Internal server error"},
        headers={
            "Access-Control-Allow-Origin": origin if origin in _cors_origins else (_cors_origins[0] if _cors_origins else "*"),
            "Access-Control-Allow-Credentials": "true",
        },
    )


# Auth
app.include_router(auth.router, prefix="/auth", tags=["Auth"])

# User & personalization
app.include_router(user.router, prefix="/user", tags=["User"])

# Mood
app.include_router(mood.router, prefix="/mood", tags=["Mood"])

# AI endpoints
app.include_router(ai.router, prefix="/ai", tags=["AI"])

# Recommendations
app.include_router(recommendations.router, prefix="/recommendations", tags=["Recommendations"])

# Cycle
app.include_router(cycle.router, prefix="/cycle", tags=["Cycle"])

# Progress
app.include_router(progress.router, prefix="/progress", tags=["Progress"])


@app.get("/health")
def health():
    return {"status": "ok", "service": "HerMindAI"}
