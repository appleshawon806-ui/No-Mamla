"""Traffic signs endpoints for PathSathi BD."""

from typing import Optional
from fastapi import APIRouter, HTTPException, Query

from ..database import get_connection
from ..models import RoadSign

router = APIRouter(prefix="/api/signs", tags=["Road Signs"])


@router.get("", response_model=list[RoadSign])
def list_signs(
    category: Optional[str] = Query(default=None, description="regulatory, warning, or informatory"),
    q: Optional[str] = Query(default=None, description="Bilingual search keyword"),
) -> list[RoadSign]:
    """Return Bangladesh traffic signs filtered by category or search term."""
    clauses: list[str] = []
    params: list[str] = []

    if category:
        clauses.append("category = ?")
        params.append(category)
    if q and q.strip():
        like = f"%{q.strip()}%"
        clauses.append(
            "(titleBn LIKE ? OR titleEn LIKE ? OR purposeBn LIKE ? OR purposeEn LIKE ? OR code LIKE ?)"
        )
        params.extend([like] * 5)

    sql = "SELECT * FROM road_signs"
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY code ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
        return [RoadSign(**dict(row)) for row in rows]


@router.get("/{sign_id}", response_model=RoadSign)
def get_sign(sign_id: str) -> RoadSign:
    """Return a single road sign by ID."""
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM road_signs WHERE id = ?", (sign_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Road sign not found")
        return RoadSign(**dict(row))
