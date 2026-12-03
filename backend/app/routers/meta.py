"""Metadata, official sources, and health check endpoints for PathSathi BD."""

from fastapi import APIRouter

from ..database import get_connection
from ..models import OfficialSourceInfo
from ..seed_data import VERIFIED_DATE

router = APIRouter(prefix="/api", tags=["Metadata"])


@router.get("/health")
def health_check() -> dict:
    """Return backend service health and dataset verification timestamp."""
    with get_connection() as conn:
        law_count = conn.execute("SELECT COUNT(*) FROM laws").fetchone()[0]
        sign_count = conn.execute("SELECT COUNT(*) FROM road_signs").fetchone()[0]
        emg_count = conn.execute("SELECT COUNT(*) FROM emergency_contacts").fetchone()[0]
    return {
        "status": "ok",
        "service": "PathSathi BD API",
        "lastVerifiedAt": VERIFIED_DATE,
        "counts": {
            "laws": law_count,
            "signs": sign_count,
            "emergencyContacts": emg_count,
        },
    }


@router.get("/meta/sources", response_model=list[OfficialSourceInfo])
def list_official_sources() -> list[OfficialSourceInfo]:
    """Return verified Bangladesh government legal and regulatory sources."""
    with get_connection() as conn:
        rows = conn.execute("SELECT * FROM official_sources ORDER BY id ASC").fetchall()
        return [OfficialSourceInfo(**dict(r)) for r in rows]
