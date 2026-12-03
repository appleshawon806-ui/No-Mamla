"""Global bilingual search endpoint for PathSathi BD."""

from typing import Optional
from fastapi import APIRouter, Query

from ..database import get_connection
from ..models import EmergencyContact, GarageVehicle, LawRecord, LegalUpdate, RoadSign, SearchResponse

router = APIRouter(prefix="/api/search", tags=["Search"])


@router.get("", response_model=SearchResponse)
def global_search(
    q: str = Query(default="", description="Bilingual search query (Bangla or English)"),
    vehicleType: Optional[str] = Query(
        default=None, description="Filter by motorcycle, car, common, signs, or emergency"
    ),
) -> SearchResponse:
    """Search across laws, traffic signs, and emergency contacts in Bangla and English."""
    term = q.strip()
    like = f"%{term}%"

    laws: list[LawRecord] = []
    signs: list[RoadSign] = []
    emergency: list[EmergencyContact] = []
    vehicles: list[GarageVehicle] = []
    updates: list[LegalUpdate] = []

    with get_connection() as conn:
        if vehicleType in (None, "", "all", "motorcycle", "car", "common"):
            sql = """
                SELECT * FROM laws
                WHERE (? = '' OR titleBn LIKE ? OR titleEn LIKE ? OR descriptionBn LIKE ?
                       OR descriptionEn LIKE ? OR penaltyBn LIKE ? OR penaltyEn LIKE ?
                       OR sectionNumber LIKE ? OR categoryLabelBn LIKE ? OR categoryLabelEn LIKE ?)
            """
            params: list[str] = [term] + [like] * 9
            if vehicleType in ("motorcycle", "car", "common"):
                sql += " AND vehicleType = ?"
                params.append(vehicleType)
            sql += " ORDER BY vehicleType ASC, category ASC"
            laws = [LawRecord(**dict(r)) for r in conn.execute(sql, params).fetchall()]

        if vehicleType in (None, "", "all", "signs", "common"):
            sign_rows = conn.execute(
                """
                SELECT * FROM road_signs
                WHERE (? = '' OR titleBn LIKE ? OR titleEn LIKE ? OR purposeBn LIKE ? OR purposeEn LIKE ? OR code LIKE ?)
                ORDER BY code ASC
                """,
                [term] + [like] * 5,
            ).fetchall()
            signs = [RoadSign(**dict(r)) for r in sign_rows]

        if vehicleType in (None, "", "all", "emergency"):
            emg_rows = conn.execute(
                """
                SELECT * FROM emergency_contacts
                WHERE (? = '' OR nameBn LIKE ? OR nameEn LIKE ? OR phone LIKE ? OR descriptionBn LIKE ? OR descriptionEn LIKE ?)
                ORDER BY isOfficial DESC, id ASC
                """,
                [term] + [like] * 5,
            ).fetchall()
            for r in emg_rows:
                data = dict(r)
                data["isOfficial"] = bool(data["isOfficial"])
                data["isEditable"] = bool(data["isEditable"])
                emergency.append(EmergencyContact(**data))

        if vehicleType in (None, "", "all", "vehicles"):
            veh_rows = conn.execute(
                """
                SELECT * FROM garage_vehicles
                WHERE (? = '' OR (brand || ' ' || model) LIKE ? OR brand LIKE ? OR model LIKE ? OR registrationNumber LIKE ? OR colorName LIKE ? OR CAST(year AS TEXT) LIKE ?)
                ORDER BY isActive DESC, createdAt DESC
                """,
                [term] + [like] * 6,
            ).fetchall()
            for r in veh_rows:
                data = dict(r)
                data["isActive"] = bool(data["isActive"])
                vehicles.append(GarageVehicle(**data))

        if vehicleType in (None, "", "all", "updates"):
            upd_rows = conn.execute(
                """
                SELECT * FROM legal_updates
                WHERE (? = '' OR titleBn LIKE ? OR titleEn LIKE ? OR summaryBn LIKE ? OR summaryEn LIKE ? OR categoryLabelBn LIKE ? OR categoryLabelEn LIKE ?)
                ORDER BY publicationDate DESC
                """,
                [term] + [like] * 6,
            ).fetchall()
            updates = [LegalUpdate(**dict(r)) for r in upd_rows]

    total = len(laws) + len(signs) + len(emergency) + len(vehicles) + len(updates)
    return SearchResponse(
        query=term,
        totalResults=total,
        laws=laws,
        signs=signs,
        emergency=emergency,
        vehicles=vehicles,
        updates=updates,
    )
