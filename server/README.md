Local FastAPI auth server

This is a minimal development server you can run locally for the Flutter app.

Requirements

Install
```bash
cd server
python -m pip install -r requirements.txt
```
Run
```bash
Local Flask auth server

This is a minimal development server you can run locally for the Flutter app.

Requirements
- Python 3.8+

Install
```bash
cd server
python -m pip install -r requirements.txt
```

Run
```bash
# development
python app.py

# or with flask/production server
python -m flask run --host=0.0.0.0 --port=3000
```

Endpoints
- POST /register  -> JSON {username, password}
- POST /login     -> JSON {username, password}

Responses are JSON with `success` (true/false) and `message`.

Notes
- Passwords are hashed with SHA-256 for simple local development (not production-grade).
- The database file `users.db` is created under the `server/` folder.

python app.py

# or with uvicorn directly
python -m uvicorn app:app --reload --host 0.0.0.0 --port 3000
```

Endpoints
- POST /register  -> JSON {username, password}
- POST /login     -> JSON {username, password}

Responses are JSON with `success` (true/false) and `message`.

Notes
- Passwords are hashed with SHA-256 for simple local development (not production-grade).
- The database file `users.db` is created under the `server/` folder.
Simple local auth server

1. Install dependencies

```bash
cd server
npm install
```

2. Start server

```bash
npm start
```

Server runs at http://localhost:3000

Use Android emulator from Flutter with `http://10.0.2.2:3000` as base URL.
