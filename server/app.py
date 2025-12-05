from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import hashlib
from pathlib import Path

DB_PATH = Path(__file__).parent / "users.db"

app = Flask(__name__)
CORS(app)


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS users (
            username TEXT PRIMARY KEY,
            password TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode('utf-8')).hexdigest()


# Initialize DB when module is loaded
init_db()


@app.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    username = (data.get('username') or '').strip()
    password = (data.get('password') or '').strip()
    if not username or not password:
        return jsonify(success=False, message='Missing username or password')

    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT 1 FROM users WHERE username = ?', (username,))
    if cur.fetchone():
        conn.close()
        return jsonify(success=False, message='User already exists')

    cur.execute('INSERT INTO users(username, password) VALUES(?, ?)', (username, hash_password(password)))
    conn.commit()
    conn.close()
    return jsonify(success=True, message='Registration successful')


@app.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username = (data.get('username') or '').strip()
    password = (data.get('password') or '').strip()
    if not username or not password:
        return jsonify(success=False, message='Missing username or password')

    conn = get_db()
    cur = conn.cursor()
    cur.execute('SELECT password FROM users WHERE username = ?', (username,))
    row = cur.fetchone()
    conn.close()
    if not row:
        return jsonify(success=False, message='Invalid credentials')
    stored = row['password'] if isinstance(row, sqlite3.Row) else row[0]
    if hash_password(password) != stored:
        return jsonify(success=False, message='Invalid credentials')
    return jsonify(success=True, message='Login successful')


@app.route('/', methods=['GET'])
def index():
    return jsonify(status='ok', message='Auth server running')


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000, debug=True)
