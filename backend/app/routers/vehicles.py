"""My Garage Vehicle CRUD endpoints for PathSathi BD."""

import datetime
import uuid
from fastapi import APIRouter, HTTPException, status

from ..database import get_connection
from ..models import GarageVehicle, GarageVehicleBase

router = APIRouter(prefix="/api/vehicles", tags=["My Garage"])


def _row_to_vehicle(row) -> GarageVehicle:
    data = dict(row)
    data["isActive"] = bool(data["isActive"])
    return GarageVehicle(**data)


@router.get("", response_model=list[GarageVehicle])
def list_vehicles() -> list[GarageVehicle]:
    """Return all vehicles saved in My Garage."""
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT * FROM garage_vehicles ORDER BY isActive DESC, createdAt DESC"
        ).fetchall()
        return [_row_to_vehicle(r) for r in rows]


@router.post("", response_model=GarageVehicle, status_code=status.HTTP_201_CREATED)
def create_vehicle(payload: GarageVehicleBase) -> GarageVehicle:
    """Add a new motorcycle or private car to My Garage and mark it active."""
    vid = f"veh-{uuid.uuid4().hex[:8]}"
    now = datetime.datetime.now(datetime.timezone.utc).isoformat()
    record = {
        "id": vid,
        "vehicleKind": payload.vehicleKind,
        "brand": payload.brand.strip(),
        "model": payload.model.strip(),
        "year": payload.year,
        "color": payload.color.strip(),
        "colorName": payload.colorName.strip() or payload.color.strip(),
        "engineCc": payload.engineCc,
        "registrationNumber": payload.registrationNumber.strip(),
        "isActive": 1,
        "createdAt": now,
        "updatedAt": now,
    }
    with get_connection() as conn:
        conn.execute("UPDATE garage_vehicles SET isActive = 0")
        conn.execute(
            """
            INSERT INTO garage_vehicles (
                id, vehicleKind, brand, model, year, color, colorName,
                engineCc, registrationNumber, isActive, createdAt, updatedAt
            ) VALUES (
                :id, :vehicleKind, :brand, :model, :year, :color, :colorName,
                :engineCc, :registrationNumber, :isActive, :createdAt, :updatedAt
            )
            """,
            record,
        )
        row = conn.execute("SELECT * FROM garage_vehicles WHERE id = ?", (vid,)).fetchone()
        return _row_to_vehicle(row)


@router.put("/{vehicle_id}", response_model=GarageVehicle)
def update_vehicle(vehicle_id: str, payload: GarageVehicleBase) -> GarageVehicle:
    """Update an existing vehicle in My Garage."""
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT * FROM garage_vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Vehicle not found")

        now = datetime.datetime.now(datetime.timezone.utc).isoformat()
        conn.execute(
            """
            UPDATE garage_vehicles SET
                vehicleKind = ?, brand = ?, model = ?, year = ?,
                color = ?, colorName = ?, engineCc = ?, registrationNumber = ?, updatedAt = ?
            WHERE id = ?
            """,
            (
                payload.vehicleKind,
                payload.brand.strip(),
                payload.model.strip(),
                payload.year,
                payload.color.strip(),
                payload.colorName.strip() or payload.color.strip(),
                payload.engineCc,
                payload.registrationNumber.strip(),
                now,
                vehicle_id,
            ),
        )
        row = conn.execute(
            "SELECT * FROM garage_vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
        return _row_to_vehicle(row)


@router.post("/{vehicle_id}/activate", response_model=GarageVehicle)
def activate_vehicle(vehicle_id: str) -> GarageVehicle:
    """Set a saved vehicle as the active My Vehicle showcase."""
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT * FROM garage_vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Vehicle not found")
        conn.execute("UPDATE garage_vehicles SET isActive = 0")
        conn.execute("UPDATE garage_vehicles SET isActive = 1 WHERE id = ?", (vehicle_id,))
        row = conn.execute(
            "SELECT * FROM garage_vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
        return _row_to_vehicle(row)


@router.delete("/{vehicle_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_vehicle(vehicle_id: str) -> None:
    """Delete a saved vehicle and promote another if needed."""
    with get_connection() as conn:
        existing = conn.execute(
            "SELECT * FROM garage_vehicles WHERE id = ?", (vehicle_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Vehicle not found")
        was_active = bool(existing["isActive"])
        conn.execute("DELETE FROM garage_vehicles WHERE id = ?", (vehicle_id,))
        if was_active:
            nxt = conn.execute(
                "SELECT id FROM garage_vehicles ORDER BY createdAt DESC LIMIT 1"
            ).fetchone()
            if nxt:
                conn.execute(
                    "UPDATE garage_vehicles SET isActive = 1 WHERE id = ?", (nxt["id"],)
                )
