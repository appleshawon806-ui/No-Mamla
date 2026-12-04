"""SQLite database initialization and helpers for PathSathi BD."""

import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator

from .seed_data import (
    EMERGENCY_CONTACTS_DATA,
    LAWS_DATA,
    LEGAL_UPDATES_DATA,
    OFFICIAL_SOURCES_DATA,
    ROAD_SIGNS_DATA,
)

DEFAULT_DB_PATH = Path(__file__).resolve().parent.parent / "pathsathi.db"


def get_db_path() -> str:
    """Return configured SQLite database file path."""
    return os.environ.get("PATHSATHI_DB_PATH", str(DEFAULT_DB_PATH))


@contextmanager
def get_connection() -> Iterator[sqlite3.Connection]:
    """Yield a SQLite connection configured with Row factory."""
    conn = sqlite3.connect(get_db_path(), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def init_db() -> None:
    """Create database tables if needed and seed verified official records."""
    with get_connection() as conn:
        cur = conn.cursor()

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS laws (
                id TEXT PRIMARY KEY,
                category TEXT NOT NULL,
                categoryLabelBn TEXT NOT NULL,
                categoryLabelEn TEXT NOT NULL,
                vehicleType TEXT NOT NULL,
                titleBn TEXT NOT NULL,
                titleEn TEXT NOT NULL,
                descriptionBn TEXT NOT NULL,
                descriptionEn TEXT NOT NULL,
                legalAct TEXT NOT NULL,
                sectionNumber TEXT NOT NULL,
                ruleNumber TEXT NOT NULL,
                applicability TEXT NOT NULL,
                applicabilityBn TEXT NOT NULL,
                applicabilityEn TEXT NOT NULL,
                penaltyBn TEXT NOT NULL,
                penaltyEn TEXT NOT NULL,
                demeritPoints INTEGER,
                ruleKind TEXT NOT NULL DEFAULT 'enacted_law',
                sourceName TEXT NOT NULL,
                sourceUrl TEXT NOT NULL,
                effectiveDate TEXT NOT NULL,
                lastVerifiedAt TEXT NOT NULL,
                verificationStatus TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS road_signs (
                id TEXT PRIMARY KEY,
                code TEXT NOT NULL,
                category TEXT NOT NULL,
                categoryLabelBn TEXT NOT NULL,
                categoryLabelEn TEXT NOT NULL,
                titleBn TEXT NOT NULL,
                titleEn TEXT NOT NULL,
                purposeBn TEXT NOT NULL,
                purposeEn TEXT NOT NULL,
                shape TEXT NOT NULL,
                svgType TEXT NOT NULL,
                reference TEXT NOT NULL,
                sourceUrl TEXT NOT NULL,
                lastVerifiedAt TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS emergency_contacts (
                id TEXT PRIMARY KEY,
                nameBn TEXT NOT NULL,
                nameEn TEXT NOT NULL,
                phone TEXT NOT NULL,
                category TEXT NOT NULL,
                descriptionBn TEXT NOT NULL,
                descriptionEn TEXT NOT NULL,
                availability TEXT NOT NULL,
                sourceName TEXT NOT NULL,
                sourceUrl TEXT NOT NULL,
                isOfficial INTEGER NOT NULL DEFAULT 0,
                isEditable INTEGER NOT NULL DEFAULT 1,
                lastVerifiedAt TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS official_sources (
                id TEXT PRIMARY KEY,
                nameBn TEXT NOT NULL,
                nameEn TEXT NOT NULL,
                descriptionBn TEXT NOT NULL,
                descriptionEn TEXT NOT NULL,
                url TEXT NOT NULL,
                category TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS garage_vehicles (
                id TEXT PRIMARY KEY,
                vehicleKind TEXT NOT NULL,
                brand TEXT NOT NULL,
                model TEXT NOT NULL,
                year INTEGER NOT NULL,
                color TEXT NOT NULL,
                colorName TEXT NOT NULL,
                engineCc INTEGER,
                registrationNumber TEXT NOT NULL DEFAULT '',
                isActive INTEGER NOT NULL DEFAULT 0,
                createdAt TEXT NOT NULL,
                updatedAt TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS legal_updates (
                id TEXT PRIMARY KEY,
                titleBn TEXT NOT NULL,
                titleEn TEXT NOT NULL,
                summaryBn TEXT NOT NULL,
                summaryEn TEXT NOT NULL,
                fullDetailsBn TEXT NOT NULL,
                fullDetailsEn TEXT NOT NULL,
                category TEXT NOT NULL,
                categoryLabelBn TEXT NOT NULL,
                categoryLabelEn TEXT NOT NULL,
                ruleNature TEXT NOT NULL,
                publicationDate TEXT NOT NULL,
                effectiveDate TEXT NOT NULL,
                lastVerifiedAt TEXT NOT NULL,
                verificationStatus TEXT NOT NULL,
                sourceName TEXT NOT NULL,
                sourceUrl TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS unichat_messages (
                id TEXT PRIMARY KEY,
                senderName TEXT NOT NULL,
                senderCity TEXT NOT NULL DEFAULT 'Dhaka',
                senderAvatar TEXT DEFAULT '',
                message TEXT DEFAULT '',
                imageData TEXT DEFAULT '',
                replyToId TEXT DEFAULT '',
                replyToSender TEXT DEFAULT '',
                replyToText TEXT DEFAULT '',
                reactions TEXT DEFAULT '{}',
                createdAt TEXT NOT NULL
            )
            """
        )

        cur.execute("PRAGMA table_info(unichat_messages)")
        existing_cols = {row[1] for row in cur.fetchall()}
        for col_name, col_def in [
            ("replyToId", "TEXT DEFAULT ''"),
            ("replyToSender", "TEXT DEFAULT ''"),
            ("replyToText", "TEXT DEFAULT ''"),
            ("reactions", "TEXT DEFAULT '{}'"),
        ]:
            if col_name not in existing_cols:
                cur.execute(f"ALTER TABLE unichat_messages ADD COLUMN {col_name} {col_def}")

        cur.execute("SELECT COUNT(*) FROM unichat_messages")
        if cur.fetchone()[0] == 0:
            cur.executemany(
                """
                INSERT INTO unichat_messages (id, senderName, senderCity, senderAvatar, message, imageData, createdAt)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                [
                    (
                        "uc-seed-1",
                        "তানভীর আহমেদ",
                        "Dhaka",
                        "",
                        "আসসালামু আলাইকুম! মিরপুর ১০ থেকে ফার্মগেট রোডে আজ কোনো ট্রাফিক বা চেকপোস্ট আপডেট আছে কি?",
                        "",
                        "2026-12-04T04:10:00+00:00",
                    ),
                    (
                        "uc-seed-2",
                        "সাকিব হাসান",
                        "Dhaka",
                        "",
                        "বিজয় সরণি সিগন্যালে হেলমেট ও কাগজপত্র চেক চলছে—সবাই ডাবল হেলমেট ও ডিজিটাল প্লেট সাথে রাখবেন।",
                        "",
                        "2026-12-04T04:15:00+00:00",
                    ),
                ],
            )

        # Upsert official laws & road signs so verified content stays current
        for item in LAWS_DATA:
            cur.execute(
                """
                INSERT INTO laws (
                    id, category, categoryLabelBn, categoryLabelEn, vehicleType,
                    titleBn, titleEn, descriptionBn, descriptionEn,
                    legalAct, sectionNumber, ruleNumber,
                    applicability, applicabilityBn, applicabilityEn,
                    penaltyBn, penaltyEn, demeritPoints, ruleKind,
                    sourceName, sourceUrl, effectiveDate, lastVerifiedAt, verificationStatus
                ) VALUES (
                    :id, :category, :categoryLabelBn, :categoryLabelEn, :vehicleType,
                    :titleBn, :titleEn, :descriptionBn, :descriptionEn,
                    :legalAct, :sectionNumber, :ruleNumber,
                    :applicability, :applicabilityBn, :applicabilityEn,
                    :penaltyBn, :penaltyEn, :demeritPoints, :ruleKind,
                    :sourceName, :sourceUrl, :effectiveDate, :lastVerifiedAt, :verificationStatus
                )
                ON CONFLICT(id) DO UPDATE SET
                    category = excluded.category,
                    categoryLabelBn = excluded.categoryLabelBn,
                    categoryLabelEn = excluded.categoryLabelEn,
                    vehicleType = excluded.vehicleType,
                    titleBn = excluded.titleBn,
                    titleEn = excluded.titleEn,
                    descriptionBn = excluded.descriptionBn,
                    descriptionEn = excluded.descriptionEn,
                    legalAct = excluded.legalAct,
                    sectionNumber = excluded.sectionNumber,
                    ruleNumber = excluded.ruleNumber,
                    applicability = excluded.applicability,
                    applicabilityBn = excluded.applicabilityBn,
                    applicabilityEn = excluded.applicabilityEn,
                    penaltyBn = excluded.penaltyBn,
                    penaltyEn = excluded.penaltyEn,
                    demeritPoints = excluded.demeritPoints,
                    ruleKind = excluded.ruleKind,
                    sourceName = excluded.sourceName,
                    sourceUrl = excluded.sourceUrl,
                    effectiveDate = excluded.effectiveDate,
                    lastVerifiedAt = excluded.lastVerifiedAt,
                    verificationStatus = excluded.verificationStatus
                """,
                item,
            )

        for sign in ROAD_SIGNS_DATA:
            cur.execute(
                """
                INSERT INTO road_signs (
                    id, code, category, categoryLabelBn, categoryLabelEn,
                    titleBn, titleEn, purposeBn, purposeEn,
                    shape, svgType, reference, sourceUrl, lastVerifiedAt
                ) VALUES (
                    :id, :code, :category, :categoryLabelBn, :categoryLabelEn,
                    :titleBn, :titleEn, :purposeBn, :purposeEn,
                    :shape, :svgType, :reference, :sourceUrl, :lastVerifiedAt
                )
                ON CONFLICT(id) DO UPDATE SET
                    code = excluded.code,
                    category = excluded.category,
                    categoryLabelBn = excluded.categoryLabelBn,
                    categoryLabelEn = excluded.categoryLabelEn,
                    titleBn = excluded.titleBn,
                    titleEn = excluded.titleEn,
                    purposeBn = excluded.purposeBn,
                    purposeEn = excluded.purposeEn,
                    shape = excluded.shape,
                    svgType = excluded.svgType,
                    reference = excluded.reference,
                    sourceUrl = excluded.sourceUrl,
                    lastVerifiedAt = excluded.lastVerifiedAt
                """,
                sign,
            )

        for contact in EMERGENCY_CONTACTS_DATA:
            row = dict(contact)
            row["isOfficial"] = 1 if contact["isOfficial"] else 0
            row["isEditable"] = 1 if contact["isEditable"] else 0
            cur.execute(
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
                ON CONFLICT(id) DO UPDATE SET
                    nameBn = excluded.nameBn,
                    nameEn = excluded.nameEn,
                    phone = excluded.phone,
                    category = excluded.category,
                    descriptionBn = excluded.descriptionBn,
                    descriptionEn = excluded.descriptionEn,
                    availability = excluded.availability,
                    sourceName = excluded.sourceName,
                    sourceUrl = excluded.sourceUrl,
                    isOfficial = excluded.isOfficial,
                    isEditable = excluded.isEditable,
                    lastVerifiedAt = excluded.lastVerifiedAt
                """,
                row,
            )

        for src in OFFICIAL_SOURCES_DATA:
            cur.execute(
                """
                INSERT INTO official_sources (
                    id, nameBn, nameEn, descriptionBn, descriptionEn, url, category
                ) VALUES (
                    :id, :nameBn, :nameEn, :descriptionBn, :descriptionEn, :url, :category
                )
                ON CONFLICT(id) DO UPDATE SET
                    nameBn = excluded.nameBn,
                    nameEn = excluded.nameEn,
                    descriptionBn = excluded.descriptionBn,
                    descriptionEn = excluded.descriptionEn,
                    url = excluded.url,
                    category = excluded.category
                """,
                src,
            )

        for upd in LEGAL_UPDATES_DATA:
            cur.execute(
                """
                INSERT INTO legal_updates (
                    id, titleBn, titleEn, summaryBn, summaryEn, fullDetailsBn, fullDetailsEn,
                    category, categoryLabelBn, categoryLabelEn, ruleNature,
                    publicationDate, effectiveDate, lastVerifiedAt, verificationStatus,
                    sourceName, sourceUrl
                ) VALUES (
                    :id, :titleBn, :titleEn, :summaryBn, :summaryEn, :fullDetailsBn, :fullDetailsEn,
                    :category, :categoryLabelBn, :categoryLabelEn, :ruleNature,
                    :publicationDate, :effectiveDate, :lastVerifiedAt, :verificationStatus,
                    :sourceName, :sourceUrl
                )
                ON CONFLICT(id) DO UPDATE SET
                    titleBn = excluded.titleBn,
                    titleEn = excluded.titleEn,
                    summaryBn = excluded.summaryBn,
                    summaryEn = excluded.summaryEn,
                    fullDetailsBn = excluded.fullDetailsBn,
                    fullDetailsEn = excluded.fullDetailsEn,
                    category = excluded.category,
                    categoryLabelBn = excluded.categoryLabelBn,
                    categoryLabelEn = excluded.categoryLabelEn,
                    ruleNature = excluded.ruleNature,
                    publicationDate = excluded.publicationDate,
                    effectiveDate = excluded.effectiveDate,
                    lastVerifiedAt = excluded.lastVerifiedAt,
                    verificationStatus = excluded.verificationStatus,
                    sourceName = excluded.sourceName,
                    sourceUrl = excluded.sourceUrl
                """,
                upd,
            )
