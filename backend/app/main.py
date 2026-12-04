"""Main FastAPI entry point for PathSathi BD Backend."""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import emergency, laws, meta, search, signs, unichat, updates, vehicles


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize SQLite schema and verified legal dataset on startup."""
    init_db()
    yield


app = FastAPI(
    title="PathSathi BD API",
    description="Bangladesh Road Transport Law, Driving Guide, Road Signs, and Emergency Services API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(meta.router)
app.include_router(laws.router)
app.include_router(signs.router)
app.include_router(emergency.router)
app.include_router(search.router)
app.include_router(vehicles.router)
app.include_router(updates.router)
app.include_router(unichat.router)


@app.get("/")
def root() -> dict:
    """API root info."""
    return {
        "name": "PathSathi BD Backend API",
        "docs": "/docs",
        "health": "/api/health",
    }
