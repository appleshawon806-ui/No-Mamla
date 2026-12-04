"""Verified Latest Traffic & Legal Updates endpoints for PathSathi BD."""

from typing import Optional
from fastapi import APIRouter, HTTPException, Query

from ..database import get_connection
from ..models import LegalUpdate
from ..services.news_fetcher import ensure_fresh_news_async, sync_live_news

router = APIRouter(prefix="/api/updates", tags=["Legal Updates"])


@router.get("", response_model=list[LegalUpdate])
def list_updates(
    category: Optional[str] = Query(default=None),
    ruleNature: Optional[str] = Query(default=None),
    q: Optional[str] = Query(default=None),
) -> list[LegalUpdate]:
    """Return verified Bangladesh traffic and legal updates ordered by publication date."""
    ensure_fresh_news_async()
    clauses: list[str] = []
    params: list[str] = []

    if category:
        clauses.append("category = ?")
        params.append(category)
    if ruleNature:
        clauses.append("ruleNature = ?")
        params.append(ruleNature)
    if q and q.strip():
        like = f"%{q.strip()}%"
        clauses.append(
            "(titleBn LIKE ? OR titleEn LIKE ? OR summaryBn LIKE ? OR summaryEn LIKE ? OR fullDetailsBn LIKE ? OR fullDetailsEn LIKE ?)"
        )
        params.extend([like] * 6)

    sql = "SELECT * FROM legal_updates"
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY publicationDate DESC, id ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
        return [LegalUpdate(**dict(r)) for r in rows]


@router.post("/refresh")
@router.get("/refresh")
def refresh_live_updates() -> dict:
    """Force-refresh live Bangladesh traffic law & BRTA news into SQLite cache."""
    return sync_live_news(force=True)


@router.get("/{update_id}", response_model=LegalUpdate)
def get_update(update_id: str) -> LegalUpdate:
    """Return a single verified legal update record."""
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM legal_updates WHERE id = ?", (update_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Legal update not found")
        return LegalUpdate(**dict(row))
