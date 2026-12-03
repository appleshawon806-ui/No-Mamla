# PathSathi BD — Bangladesh Road Law & Safety Application

**"Know the Rules. Drive Safe. Reach Home."**  
**"আইন জানুন, নিরাপদে চলুন, নিশ্চিন্তে ফিরুন।"**

PathSathi BD is a mobile-first, bilingual (Bangla & English), light/dark-themed web application built for motorcycle riders and private car drivers in Bangladesh.

## Project Structure (Separate Backend & Frontend)

```text
pathsathi-bd/
├── backend/                 # FastAPI + SQLite REST API
│   ├── app/
│   │   ├── main.py          # FastAPI entrypoint, CORS, lifespan seeding
│   │   ├── database.py      # SQLite schema & verified legal seed sync
│   │   ├── models.py        # Pydantic v2 models
│   │   ├── seed_data.py     # Verified RTA 2018, RTR 2022, Speed Limit 2024, Highways Act 2021 data
│   │   └── routers/         # laws, signs, emergency CRUD, bilingual search, meta/health
│   ├── tests/test_api.py    # Pytest API verification suite
│   └── requirements.txt
└── frontend/                # Mobile-first ES Module SPA + PWA
    ├── index.html
    ├── manifest.json
    ├── sw.js                # Offline asset caching
    ├── server.py            # Static server + /api proxy
    ├── css/                 # Design tokens (Light/Dark), base layout, UI components
    └── js/                  # Bilingual i18n (bn/en), state, icons/road signs, router, 11 pages
```

## Running the Application

### 1. Start Backend (`http://127.0.0.1:8000`)
```bash
cd backend
python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 2. Start Frontend (`http://127.0.0.1:3000`)
```bash
cd frontend
python3 server.py
```

Or run both together:
```bash
bash start.sh
```

### 3. Run Backend Tests
```bash
pytest -v backend/tests/test_api.py
```

## Legal Disclaimer

This application is an educational information platform. It does not replace official BRTA instructions, the applicable laws, or professional legal advice. Always verify important legal requirements through official sources (`https://brta.gov.bd/`, `https://bsp.brta.gov.bd/`, `https://rthd.gov.bd/pages/laws`, `https://bdlaws.minlaw.gov.bd/act-1175.html`).
