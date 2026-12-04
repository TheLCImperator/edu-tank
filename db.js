// Database layer (Neon Postgres).
// DATABASE_URL is read from the real environment (Render: Environment tab) or, for local use,
// from a file called .env.local next to this file (what `neon deploy` writes). Never commit that file.
// The connection string is never logged.
const fs = require("fs");
const path = require("path");

try {   // tiny .env.local reader; real environment variables always win
    for (const line of fs.readFileSync(path.join(__dirname, ".env.local"), "utf8").split("\n")) {
        const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
        if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
} catch { /* no .env.local: fine */ }

const SCHEMA = `
CREATE TABLE IF NOT EXISTS accounts (
    id          BIGSERIAL PRIMARY KEY,
    username    TEXT UNIQUE NOT NULL,
    pass_hash   TEXT NOT NULL,
    role        TEXT NOT NULL DEFAULT 'player',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);`;

let pool = null;

async function init() {
    if (!process.env.DATABASE_URL) {
        console.log("Database: DATABASE_URL is not set, running without saved data");
        return false;
    }
    let Pool;
    try { ({ Pool } = require("pg")); }
    catch { console.log("Database: the 'pg' package is missing. Run: npm install"); return false; }

    // Neon strings end with channel_binding=require, which the pg library may reject. TLS stays on.
    const url = process.env.DATABASE_URL.replace(/([?&])channel_binding=[^&]*&?/, "$1").replace(/[?&]$/, "");
    pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: true }, max: 5 });
    pool.on("error", e => console.log("Database: connection error -", e.code || "unknown"));
    try {
        await pool.query(SCHEMA);
        console.log("Database: connected, tables ready");
        return true;
    } catch (e) {
        console.log("Database: connection failed -", e.code || String(e.message).split("\n")[0]);
        pool = null;
        return false;
    }
}

const query = (text, params) => {
    if (!pool) throw new Error("database not connected");
    return pool.query(text, params);
};

module.exports = { init, query, ready: () => !!pool };
