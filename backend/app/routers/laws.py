"""Laws endpoints for PathSathi BD."""

from typing import Optional
from fastapi import APIRouter, HTTPException, Query

from ..database import get_connection
from ..models import CategorySummary, LawRecord

router = APIRouter(prefix="/api/laws", tags=["Laws"])


@router.get("", response_model=list[LawRecord])
def list_laws(
    vehicleType: Optional[str] = Query(default=None, description="motorcycle, car, or common"),
    category: Optional[str] = Query(default=None, description="Category code e.g. A, B, D"),
    ruleKind: Optional[str] = Query(default=None, description="enacted_law or safety_guideline"),
    q: Optional[str] = Query(default=None, description="Bilingual search keyword"),
) -> list[LawRecord]:
    """Return structured Bangladesh road law records with optional filtering."""
    clauses: list[str] = []
    params: list[str] = []

    if vehicleType:
        clauses.append("vehicleType = ?")
        params.append(vehicleType)
    if category:
        clauses.append("category = ?")
        params.append(category)
    if ruleKind:
        clauses.append("ruleKind = ?")
        params.append(ruleKind)
    if q and q.strip():
        like = f"%{q.strip()}%"
        clauses.append(
            "(titleBn LIKE ? OR titleEn LIKE ? OR descriptionBn LIKE ? OR descriptionEn LIKE ? "
            "OR penaltyBn LIKE ? OR penaltyEn LIKE ? OR sectionNumber LIKE ? OR categoryLabelBn LIKE ? OR categoryLabelEn LIKE ?)"
        )
        params.extend([like] * 9)

    sql = "SELECT * FROM laws"
    if clauses:
        sql += " WHERE " + " AND ".join(clauses)
    sql += " ORDER BY vehicleType ASC, category ASC, id ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
        return [LawRecord(**dict(row)) for row in rows]


@router.get("/categories", response_model=list[CategorySummary])
def list_categories(vehicleType: Optional[str] = Query(default=None)) -> list[CategorySummary]:
    """Return distinct categories and record counts."""
    sql = """
        SELECT category AS code, categoryLabelBn AS labelBn, categoryLabelEn AS labelEn,
               vehicleType, COUNT(*) AS count
        FROM laws
    """
    params: list[str] = []
    if vehicleType:
        sql += " WHERE vehicleType = ?"
        params.append(vehicleType)
    sql += " GROUP BY category, vehicleType ORDER BY vehicleType ASC, category ASC"

    with get_connection() as conn:
        rows = conn.execute(sql, params).fetchall()
        return [CategorySummary(**dict(row)) for row in rows]


@router.get("/{law_id}", response_model=LawRecord)
def get_law(law_id: str) -> LawRecord:
    """Return a single law record by ID."""
    with get_connection() as conn:
        row = conn.execute("SELECT * FROM laws WHERE id = ?", (law_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Law record not found")
        return LawRecord(**dict(row))
