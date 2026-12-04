"""Main FastAPI entry point for PathSathi BD Backend."""

from contextlib import asynccontextmanager
import threading
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import emergency, laws, meta, search, signs, unichat, updates, vehicles
from .services.news_fetcher import REFRESH_INTERVAL_SECONDS, sync_live_news


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize SQLite schema, seed data, and 60-minute live news auto-refresh."""
    init_db()
    stop_event = threading.Event()

    def _auto_refresh_loop() -> None:
        while not stop_event.is_set():
            try:
                sync_live_news(force=True)
            except Exception:
                pass
            if stop_event.wait(REFRESH_INTERVAL_SECONDS):
                break

    threading.Thread(target=_auto_refresh_loop, daemon=True).start()
    yield
    stop_event.set()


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
