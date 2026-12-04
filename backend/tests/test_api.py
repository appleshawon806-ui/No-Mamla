"""Automated API tests for PathSathi BD Backend."""

import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))


@pytest.fixture()
def client(tmp_path):
    """Create an isolated SQLite DB and FastAPI TestClient per test."""
    db_file = tmp_path / "test_pathsathi.db"
    os.environ["PATHSATHI_DB_PATH"] = str(db_file)
    from app.database import init_db
    from app.main import app

    init_db()
    with TestClient(app) as c:
        yield c


def test_health_and_sources(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["counts"]["laws"] >= 30
    assert body["counts"]["signs"] >= 18
    assert body["counts"]["emergencyContacts"] == 3

    sources = client.get("/api/meta/sources")
    assert sources.status_code == 200
    urls = {s["url"] for s in sources.json()}
    assert "https://brta.gov.bd/" in urls
    assert "https://bsp.brta.gov.bd/" in urls
    assert "https://rthd.gov.bd/pages/laws" in urls


def test_motorcycle_and_car_categories_complete(client):
    mc_cats = client.get("/api/laws/categories?vehicleType=motorcycle").json()
    mc_codes = {c["code"] for c in mc_cats}
    assert set("ABCDEFGHIJKLM").issubset(mc_codes)

    car_cats = client.get("/api/laws/categories?vehicleType=car").json()
    car_codes = {c["code"] for c in car_cats}
    assert set("ABCDEFGHIJKLMNOP").issubset(car_codes)


def test_bilingual_search(client):
    bn_res = client.get("/api/search", params={"q": "হেলমেট"}).json()
    assert bn_res["totalResults"] >= 1
    assert any(l["vehicleType"] == "motorcycle" for l in bn_res["laws"])

    en_res = client.get("/api/search", params={"q": "Tax Token"}).json()
    assert en_res["totalResults"] >= 1

    sign_res = client.get("/api/search", params={"q": "STOP"}).json()
    assert len(sign_res["signs"]) >= 1


def test_emergency_official_locked_and_custom_crud(client):
    # Official 999 cannot be deleted or edited
    del_official = client.delete("/api/emergency/emg-999")
    assert del_official.status_code == 403

    # Create custom verified contact
    created = client.post(
        "/api/emergency",
        json={
            "nameBn": "পারিবারিক জরুরি যোগাযোগ",
            "nameEn": "Family Emergency Contact",
            "phone": "01700000000",
            "category": "personal",
            "descriptionBn": "দুর্ঘটনা বা জরুরি প্রয়োজনে কল করুন",
            "descriptionEn": "Call in case of accident or emergency",
            "availability": "24/7",
        },
    )
    assert created.status_code == 201
    cid = created.json()["id"]

    # Update custom contact
    updated = client.put(
        f"/api/emergency/{cid}",
        json={
            "nameBn": "আপডেটেড জরুরি যোগাযোগ",
            "nameEn": "Updated Emergency Contact",
            "phone": "01800000000",
            "category": "personal",
            "descriptionBn": "আপডেট বিবরণ",
            "descriptionEn": "Updated description",
            "availability": "24/7",
        },
    )
    assert updated.status_code == 200
    assert updated.json()["phone"] == "01800000000"

    # Delete custom contact
    deleted = client.delete(f"/api/emergency/{cid}")
    assert deleted.status_code == 204


def test_garage_vehicle_crud_and_search(client):
    created = client.post(
        "/api/vehicles",
        json={
            "vehicleKind": "motorcycle",
            "brand": "Yamaha",
            "model": "R15 V4",
            "year": 2024,
            "color": "#047857",
            "colorName": "Emerald Green",
            "engineCc": 155,
            "registrationNumber": "DHAKA METRO-LA-45-1234",
        },
    )
    assert created.status_code == 201
    vid = created.json()["id"]
    assert created.json()["isActive"] is True

    # Global search finds saved vehicle
    sr = client.get("/api/search", params={"q": "Yamaha R15"}).json()
    assert len(sr["vehicles"]) == 1

    # Update vehicle
    upd = client.put(
        f"/api/vehicles/{vid}",
        json={
            "vehicleKind": "motorcycle",
            "brand": "Yamaha",
            "model": "R15 V4 M",
            "year": 2025,
            "color": "#1d4ed8",
            "colorName": "Racing Blue",
            "engineCc": 155,
            "registrationNumber": "DHAKA METRO-LA-45-1234",
        },
    )
    assert upd.status_code == 200
    assert upd.json()["model"] == "R15 V4 M"

    # Delete vehicle
    d = client.delete(f"/api/vehicles/{vid}")
    assert d.status_code == 204
    assert client.get("/api/vehicles").json() == []


def test_legal_updates_and_search(client):
    res = client.get("/api/updates")
    assert res.status_code == 200
    items = res.json()
    assert len(items) >= 7
    natures = {u["ruleNature"] for u in items}
    assert "published_rules" in natures
    assert "proposed_amendment" in natures

    # Search finds legal updates too
    sr = client.get("/api/search", params={"q": "Speed Limit Guidelines"}).json()
    assert len(sr["updates"]) >= 1


def test_live_news_rss_parser_and_refresh_endpoint(client):
    from app.services.news_fetcher import parse_google_news_rss

    sample_rss = b"""<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0">
      <channel>
        <item>
          <title>\xe0\xa6\xa1\xe0\xa7\x8d\xe0\xa6\xb0\xe0\xa6\xbe\xe0\xa6\x87\xe0\xa6\xad\xe0\xa6\xbf\xe0\xa6\x82 \xe0\xa6\xb2\xe0\xa6\xbe\xe0\xa6\x87\xe0\xa6\xb8\xe0\xa7\x87\xe0\xa6\xa8\xe0\xa7\x8d\xe0\xa6\xb8 \xe0\xa6\xa8\xe0\xa6\xac\xe0\xa6\xbe\xe0\xa7\x9f\xe0\xa6\xa8\xe0\xa7\x87 \xe0\xa6\xa8\xe0\xa6\xa4\xe0\xa7\x81\xe0\xa6\xa8 \xe0\xa6\xa8\xe0\xa6\xbf\xe0\xa7\x9f\xe0\xa6\xae \xe0\xa6\x9a\xe0\xa6\xbe\xe0\xa6\xb2\xe0\xa7\x81 \xe0\xa6\x95\xe0\xa6\xb0\xe0\xa6\xb2 \xe0\xa6\xac\xe0\xa6\xbf\xe0\xa6\x86\xe0\xa6\xb0\xe0\xa6\x9f\xe0\xa6\xbf\xe0\xa6\x8f - \xe0\xa6\xaa\xe0\xa7\x8d\xe0\xa6\xb0\xe0\xa6\xa5\xe0\xa6\xae \xe0\xa6\x86\xe0\xa6\xb2\xe0\xa7\x8b</title>
          <link>https://www.prothomalo.com/bangladesh/brta-license-update</link>
          <pubDate>Thu, 03 Dec 2026 09:30:00 GMT</pubDate>
          <description>&lt;p&gt;BRTA announces digital driving license renewal update.&lt;/p&gt;</description>
          <source url="https://www.prothomalo.com">\xe0\xa6\xaa\xe0\xa7\x8d\xe0\xa6\xb0\xe0\xa6\xa5\xe0\xa6\xae \xe0\xa6\x86\xe0\xa6\xb2\xe0\xa7\x8b</source>
        </item>
      </channel>
    </rss>"""
    parsed = parse_google_news_rss(sample_rss, limit=5)
    assert len(parsed) == 1
    assert parsed[0]["sourceName"] == "প্রথম আলো"
    assert parsed[0]["titleBn"] == "ড্রাইভিং লাইসেন্স নবায়নে নতুন নিয়ম চালু করল বিআরটিএ"
    assert parsed[0]["publicationDate"] == "2026-12-03"
    assert parsed[0]["sourceUrl"] == "https://www.prothomalo.com/bangladesh/brta-license-update"
    assert parsed[0]["category"] == "driving_license"

    # Refresh endpoint gracefully handles offline sandbox and preserves fallback updates
    refresh_res = client.post("/api/updates/refresh")
    assert refresh_res.status_code == 200
    assert len(client.get("/api/updates").json()) >= 7
