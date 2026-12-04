"""Automatic Bangladesh traffic law & BRTA news fetcher using built-in urllib & ElementTree."""

from __future__ import annotations

from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import hashlib
from html.parser import HTMLParser
import re
import threading
import time
from typing import Optional
import urllib.request
import xml.etree.ElementTree as ET

from ..database import get_connection

GOOGLE_NEWS_RSS_URL = (
    "https://news.google.com/rss/search?"
    "q=BRTA+OR+%E0%A6%AC%E0%A6%BF%E0%A6%86%E0%A6%B0%E0%A6%9F%E0%A6%BF%E0%A6%8F+"
    "OR+%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AB%E0%A6%BF%E0%A6%95+%E0%A6%86%E0%A6%87%E0%A6%A8+"
    "OR+%E0%A6%B8%E0%A7%9C%E0%A6%95+%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AC%E0%A6%B9%E0%A6%A8+%E0%A6%86%E0%A6%87%E0%A6%A8"
    "&hl=bn&gl=BD&ceid=BD:bn"
)
BRTA_NOTICES_URL = "https://brta.gov.bd/site/view/notices"
REFRESH_INTERVAL_SECONDS = 3600  # 60 minutes

_refresh_lock = threading.Lock()
_last_refresh_ts: float = 0.0
_last_refresh_count: int = 0

CATEGORY_LABELS = {
    "brta_announcement": ("বিআরটিএ ঘোষণা", "BRTA Announcements"),
    "legal_update": ("আইন আপডেট", "Road Transport Legal Updates"),
    "traffic_regulation": ("নতুন ট্রাফিক বিধি", "New Traffic Regulations"),
    "gov_notification": ("সরকারি প্রজ্ঞাপন", "Government Notifications"),
    "driving_license": ("ড্রাইভিং লাইসেন্স", "Driving License Updates"),
    "vehicle_registration": ("রেজিস্ট্রেশন", "Vehicle Registration Updates"),
    "road_safety": ("সড়ক নিরাপত্তা", "Road Safety Announcements"),
}


def _today_iso() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d")


def _parse_pub_date(raw_date: str) -> str:
    if not raw_date:
        return _today_iso()
    try:
        dt = parsedate_to_datetime(raw_date.strip())
        return dt.strftime("%Y-%m-%d")
    except Exception:
        return _today_iso()


def _strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw or "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def _clean_rss_title(title: str, source_name: str) -> str:
    cleaned = (title or "").strip()
    if source_name and cleaned.endswith(f" - {source_name}"):
        cleaned = cleaned[: -(len(source_name) + 3)].strip()
    elif " - " in cleaned:
        head, tail = cleaned.rsplit(" - ", 1)
        if len(tail) <= 45:
            cleaned = head.strip()
    return cleaned or title


def _classify_news(title: str, source_name: str) -> tuple[str, str, str, str]:
    low = f"{title} {source_name}".lower()
    if "লাইসেন্স" in low or "license" in low or "licence" in low:
        cat = "driving_license"
        nature = "announcement"
    elif "রেজিস্ট্রেশন" in low or "নম্বর প্লেট" in low or "registration" in low or "ফিটনেস" in low or "fitness" in low:
        cat = "vehicle_registration"
        nature = "announcement"
    elif "বিআরটিএ" in low or "brta" in low:
        cat = "brta_announcement"
        nature = "announcement"
    elif "প্রজ্ঞাপন" in low or "গেজেট" in low or "মন্ত্রণালয়" in low or "gazette" in low:
        cat = "gov_notification"
        nature = "published_rules"
    elif "আইন" in low or "মামলা" in low or "জরিমানা" in low or "সংশোধন" in low or "law" in low or "act" in low:
        cat = "legal_update"
        nature = "enacted_law"
    elif "ট্রাফিক" in low or "যানজট" in low or "সিগন্যাল" in low or "traffic" in low:
        cat = "traffic_regulation"
        nature = "published_rules"
    else:
        cat = "road_safety"
        nature = "safety_advice"

    label_bn, label_en = CATEGORY_LABELS[cat]
    return cat, label_bn, label_en, nature


def parse_google_news_rss(xml_bytes: bytes, limit: int = 12) -> list[dict]:
    """Parse Google News RSS XML bytes into normalized LegalUpdate dictionaries."""
    root = ET.fromstring(xml_bytes)
    today = _today_iso()
    items: list[dict] = []

    for item in root.findall("./channel/item")[:limit]:
        raw_title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "").strip()
        if not raw_title or not link:
            continue

        source_el = item.find("source")
        source_name = (source_el.text or "").strip() if source_el is not None and source_el.text else "Google News BD"
        clean_title = _clean_rss_title(raw_title, source_name)
        pub_date = _parse_pub_date(item.findtext("pubDate") or "")
        desc_text = _strip_html(item.findtext("description") or "")
        if len(desc_text) > 220:
            desc_text = desc_text[:217].rstrip() + "..."
        summary_bn = desc_text or f"{source_name} — {clean_title}"

        cat, label_bn, label_en, nature = _classify_news(clean_title, source_name)
        digest = hashlib.sha1(link.encode("utf-8")).hexdigest()[:12]

        items.append(
            {
                "id": f"news-{digest}",
                "titleBn": clean_title,
                "titleEn": clean_title,
                "summaryBn": summary_bn,
                "summaryEn": f"Published by {source_name} on {pub_date}. Tap to read the original article.",
                "fullDetailsBn": f"{summary_bn}\n\nমূল সূত্র: {source_name} ({pub_date})",
                "fullDetailsEn": f"{clean_title}\n\nSource: {source_name} ({pub_date})",
                "category": cat,
                "categoryLabelBn": label_bn,
                "categoryLabelEn": label_en,
                "ruleNature": nature,
                "publicationDate": pub_date,
                "effectiveDate": pub_date,
                "lastVerifiedAt": today,
                "verificationStatus": "verified",
                "sourceName": source_name,
                "sourceUrl": link,
            }
        )

    return items


class _BrtaNoticesParser(HTMLParser):
    """Lightweight HTML parser for top notice links on brta.gov.bd."""

    def __init__(self) -> None:
        super().__init__()
        self._in_a = False
        self._href = ""
        self._text_parts: list[str] = []
        self.links: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, Optional[str]]]) -> None:
        if tag.lower() == "a":
            attr_map = dict(attrs)
            href = (attr_map.get("href") or "").strip()
            if "/site/notices/" in href or "/uploads/notices/" in href or ".pdf" in href.lower():
                self._in_a = True
                self._href = href
                self._text_parts = []

    def handle_data(self, data: str) -> None:
        if self._in_a:
            self._text_parts.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "a" and self._in_a:
            text = re.sub(r"\s+", " ", "".join(self._text_parts)).strip()
            if text and len(text) >= 8:
                self.links.append((text, self._href))
            self._in_a = False
            self._href = ""
            self._text_parts = []


def fetch_google_news_rss(limit: int = 12) -> list[dict]:
    """Fetch latest Bangladesh traffic law & BRTA news from Google News RSS."""
    req = urllib.request.Request(
        GOOGLE_NEWS_RSS_URL,
        headers={"User-Agent": "Mozilla/5.0 (compatible; NoMamlaBot/1.0)"},
    )
    with urllib.request.urlopen(req, timeout=6) as resp:
        xml_bytes = resp.read()
    return parse_google_news_rss(xml_bytes, limit=limit)


def fetch_brta_notices(limit: int = 4) -> list[dict]:
    """Optionally fetch top official notices from brta.gov.bd with a strict 5s timeout."""
    try:
        req = urllib.request.Request(
            BRTA_NOTICES_URL,
            headers={"User-Agent": "Mozilla/5.0 (compatible; NoMamlaBot/1.0)"},
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            html_text = resp.read().decode("utf-8", errors="ignore")
        parser = _BrtaNoticesParser()
        parser.feed(html_text)
        today = _today_iso()
        items: list[dict] = []
        seen_urls: set[str] = set()
        for title, href in parser.links:
            full_url = href if href.startswith("http") else f"https://brta.gov.bd{href if href.startswith('/') else '/' + href}"
            if full_url in seen_urls:
                continue
            seen_urls.add(full_url)
            digest = hashlib.sha1(full_url.encode("utf-8")).hexdigest()[:12]
            cat, label_bn, label_en, nature = _classify_news(title, "BRTA")
            items.append(
                {
                    "id": f"brta-{digest}",
                    "titleBn": title,
                    "titleEn": title,
                    "summaryBn": f"বিআরটিএ অফিসিয়াল নোটিশ: {title}",
                    "summaryEn": f"Official BRTA Notice: {title}",
                    "fullDetailsBn": f"বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA)-এর অফিসিয়াল নোটিশ:\n{title}",
                    "fullDetailsEn": f"Official notice published on brta.gov.bd:\n{title}",
                    "category": cat,
                    "categoryLabelBn": label_bn,
                    "categoryLabelEn": label_en,
                    "ruleNature": nature,
                    "publicationDate": today,
                    "effectiveDate": today,
                    "lastVerifiedAt": today,
                    "verificationStatus": "verified",
                    "sourceName": "BRTA",
                    "sourceUrl": full_url,
                }
            )
            if len(items) >= limit:
                break
        return items
    except Exception:
        return []


def sync_live_news(force: bool = False) -> dict:
    """Fetch live RSS + optional BRTA notices and cache in SQLite (60-minute TTL)."""
    global _last_refresh_ts, _last_refresh_count
    with _refresh_lock:
        now = time.time()
        if not force and _last_refresh_ts > 0 and (now - _last_refresh_ts) < REFRESH_INTERVAL_SECONDS:
            return {"refreshed": False, "count": _last_refresh_count, "cached": True}

        fetched: list[dict] = []
        try:
            fetched.extend(fetch_google_news_rss(limit=12))
        except Exception:
            pass
        fetched.extend(fetch_brta_notices(limit=4))

        _last_refresh_ts = time.time()
        if not fetched:
            return {"refreshed": False, "count": 0, "cached": False}

        with get_connection() as conn:
            conn.execute("DELETE FROM legal_updates WHERE id LIKE 'news-%' OR id LIKE 'brta-%'")
            conn.executemany(
                """
                INSERT OR REPLACE INTO legal_updates (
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
                """,
                fetched,
            )
            conn.commit()

        _last_refresh_count = len(fetched)
        return {"refreshed": True, "count": len(fetched), "cached": False}


def ensure_fresh_news_async() -> None:
    """Trigger a non-blocking background refresh if cache TTL (60m) has expired."""
    if _last_refresh_ts > 0 and (time.time() - _last_refresh_ts) < REFRESH_INTERVAL_SECONDS:
        return
    threading.Thread(target=sync_live_news, kwargs={"force": False}, daemon=True).start()
