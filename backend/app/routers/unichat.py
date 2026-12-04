"""UniChat Community Group Chat Router (Text, Photo, Reply, Unsend & Reactions)."""

from datetime import datetime, timezone
import json
import uuid

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from ..database import get_connection

router = APIRouter(prefix="/api/unichat", tags=["unichat"])
ALLOWED_REACTIONS = {"😂", "❤️", "🤗", "😡", "😢"}


class UniChatCreatePayload(BaseModel):
    senderName: str = Field(default="PathSathi Rider", min_length=1, max_length=80)
    senderCity: str = Field(default="Dhaka", max_length=60)
    senderAvatar: str = Field(default="", max_length=120000)
    message: str = Field(default="", max_length=2000)
    imageData: str = Field(default="", max_length=650000)
    replyToId: str = Field(default="", max_length=80)
    replyToSender: str = Field(default="", max_length=80)
    replyToText: str = Field(default="", max_length=200)


class UniChatReactPayload(BaseModel):
    emoji: str = Field(min_length=1, max_length=12)
    userName: str = Field(default="PathSathi Rider", max_length=80)


def _parse_reactions(raw: str | dict | None) -> dict:
    if isinstance(raw, dict):
        return raw
    if not raw:
        return {}
    try:
        parsed = json.loads(raw)
        return parsed if isinstance(parsed, dict) else {}
    except Exception:
        return {}


def _format_row(row: dict) -> dict:
    row["reactions"] = _parse_reactions(row.get("reactions"))
    return row


@router.get("")
def list_messages(limit: int = 100) -> list[dict]:
    """Return latest UniChat group messages ordered chronologically."""
    safe_limit = max(1, min(limit, 200))
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute(
            """
            SELECT id, senderName, senderCity, senderAvatar, message, imageData,
                   replyToId, replyToSender, replyToText, reactions, createdAt
            FROM unichat_messages
            ORDER BY createdAt DESC
            LIMIT ?
            """,
            (safe_limit,),
        )
        rows = [_format_row(dict(r)) for r in cur.fetchall()]
    rows.reverse()
    return rows


@router.post("", status_code=201)
def create_message(payload: UniChatCreatePayload) -> dict:
    """Post a new text/photo/reply message to UniChat group."""
    msg_text = payload.message.strip()
    img_data = payload.imageData.strip()
    if not msg_text and not img_data:
        raise HTTPException(status_code=400, detail="Message text or photo is required")

    msg_id = f"uc-{uuid.uuid4().hex[:12]}"
    created_at = datetime.now(timezone.utc).isoformat()
    row = {
        "id": msg_id,
        "senderName": payload.senderName.strip() or "PathSathi Rider",
        "senderCity": payload.senderCity.strip() or "Dhaka",
        "senderAvatar": payload.senderAvatar or "",
        "message": msg_text,
        "imageData": img_data,
        "replyToId": payload.replyToId.strip(),
        "replyToSender": payload.replyToSender.strip(),
        "replyToText": payload.replyToText.strip(),
        "reactions": "{}",
        "createdAt": created_at,
    }
    with get_connection() as conn:
        conn.execute(
            """
            INSERT INTO unichat_messages (
                id, senderName, senderCity, senderAvatar, message, imageData,
                replyToId, replyToSender, replyToText, reactions, createdAt
            ) VALUES (
                :id, :senderName, :senderCity, :senderAvatar, :message, :imageData,
                :replyToId, :replyToSender, :replyToText, :reactions, :createdAt
            )
            """,
            row,
        )
    return _format_row(dict(row))


@router.post("/{msg_id}/react")
def toggle_reaction(msg_id: str, payload: UniChatReactPayload) -> dict:
    """Toggle an emoji reaction (😂, ❤️, 🤗, 😡, 😢) for a user on a message."""
    emoji = payload.emoji.strip()
    if emoji not in ALLOWED_REACTIONS:
        raise HTTPException(status_code=400, detail="Unsupported reaction emoji")

    user = payload.userName.strip() or "PathSathi Rider"
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute("SELECT reactions FROM unichat_messages WHERE id = ?", (msg_id,))
        found = cur.fetchone()
        if not found:
            raise HTTPException(status_code=404, detail="Message not found")

        reactions = _parse_reactions(found[0])
        users = reactions.get(emoji, [])
        if not isinstance(users, list):
            users = []
        if user in users:
            users = [u for u in users if u != user]
        else:
            users.append(user)

        if users:
            reactions[emoji] = users
        else:
            reactions.pop(emoji, None)

        conn.execute(
            "UPDATE unichat_messages SET reactions = ? WHERE id = ?",
            (json.dumps(reactions, ensure_ascii=False), msg_id),
        )
    return {"id": msg_id, "reactions": reactions}


@router.delete("/{msg_id}", status_code=204)
def delete_message(msg_id: str) -> None:
    """Unsend (delete) a message from UniChat."""
    with get_connection() as conn:
        cur = conn.execute("DELETE FROM unichat_messages WHERE id = ?", (msg_id,))
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Message not found")
