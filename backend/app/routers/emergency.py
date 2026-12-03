"""Emergency contacts endpoints for PathSathi BD."""

import datetime
import uuid
from fastapi import APIRouter, HTTPException, status

from ..database import get_connection
from ..models import EmergencyContact, EmergencyContactBase

router = APIRouter(prefix="/api/emergency", tags=["Emergency"])


def _row_to_contact(row) -> EmergencyContact:
    data = dict(row)
    data["isOfficial"] = bool(data["isOfficial"])
    data["isEditable"] = bool(data["isEditable"])
    return EmergencyContact(**data)


@router.get("", response_model=list[EmergencyContact])
def list_emergency_contacts() -> list[EmergencyContact]:
    """List verified official emergency numbers first, followed by user-added contacts."""
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT * FROM emergency_contacts ORDER BY isOfficial DESC, id ASC"
        ).fetchall()
        return [_row_to_contact(r) for r in rows]


@router.post("", response_model=EmergencyContact, status_code=status.HTTP_201_CREATED)
def create_emergency_contact(payload: EmergencyContactBase) -> EmergencyContact:
    """Add a verified custom emergency contact (e.g., family, local highway police)."""
    contact_id = f"custom-{uuid.uuid4().hex[:8]}"
    today = datetime.date.today().isoformat()
    record = {
        "id": contact_id,
        "nameBn": payload.nameBn.strip(),
        "nameEn": payload.nameEn.strip(),
        "phone": payload.phone.strip(),
        "category": payload.category,
        "descriptionBn": payload.descriptionBn.strip(),
        "descriptionEn": payload.descriptionEn.strip(),
        "availability": payload.availability.strip() or "24/7",
        "sourceName": payload.sourceName.strip() or "User Verified Contact",
        "sourceUrl": payload.sourceUrl.strip(),
        "isOfficial": 0,
        "isEditable": 1,
        "lastVerifiedAt": today,
    }
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO emergency_contacts (
                id, nameBn, nameEn, phone, category,
                descriptionBn, descriptionEn, availability,
                sourceName, sourceUrl, isOfficial, isEditable, lastVerifiedAt
            ) VALUES (
                :id, :nameBn, :nameEn, :phone, :category,
                :descriptionBn, :descriptionEn, :availability,
                :sourceName, :sourceUrl, :isOfficial, :isEditable, :lastVerifiedAt
            )
            """,
            record,
        )
        row = conn.execute(
            "SELECT * FROM emergency_contacts WHERE id = ?", (contact_id,)
        ).fetchone()
        return _row_to_contact(row)


@router.put("/{contact_id}", response_model=EmergencyContact)
def update_emergency_contact(
    contact_id: str, payload: EmergencyContactBase
) -> EmergencyContact:
    """Update a user-editable emergency contact; official locked records cannot be altered."""
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT * FROM emergency_contacts WHERE id = ?", (contact_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Emergency contact not found")
        if not existing["isEditable"]:
            raise HTTPException(
                status_code=403,
                detail="Official verified emergency numbers (999, 102, 16438) cannot be modified.",
            )

        today = datetime.date.today().isoformat()
        conn.execute(
            """
            UPDATE emergency_contacts SET
                nameBn = ?, nameEn = ?, phone = ?, category = ?,
                descriptionBn = ?, descriptionEn = ?, availability = ?,
                sourceName = ?, sourceUrl = ?, lastVerifiedAt = ?
            WHERE id = ?
            """,
            (
                payload.nameBn.strip(),
                payload.nameEn.strip(),
                payload.phone.strip(),
                payload.category,
                payload.descriptionBn.strip(),
                payload.descriptionEn.strip(),
                payload.availability.strip() or "24/7",
                payload.sourceName.strip() or "User Verified Contact",
                payload.sourceUrl.strip(),
                today,
                contact_id,
            ),
        )
        updated = conn.execute(
            "SELECT * FROM emergency_contacts WHERE id = ?", (contact_id,)
        ).fetchone()
        return _row_to_contact(updated)


@router.delete("/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_emergency_contact(contact_id: str) -> None:
    """Delete a user-added emergency contact."""
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT * FROM emergency_contacts WHERE id = ?", (contact_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Emergency contact not found")
        if not existing["isEditable"]:
            raise HTTPException(
                status_code=403,
                detail="Official verified emergency numbers cannot be deleted.",
            )
        conn.execute("DELETE FROM emergency_contacts WHERE id = ?", (contact_id,))
