/* Visit and star totals for the bar at the bottom of every page.
   Vercel runs this file on its own (anything in /api becomes a small server function).

   The totals live in an Upstash Redis database connected to the Vercel project
   (Vercel project > Storage > Upstash for Redis). Connecting it adds the database
   address and key to the project as environment variables, which this file finds itself.
   Until a database is connected it answers {"ready": false} and the pages keep the bar
   hidden (a plain answer rather than an error, so visitors' browsers log nothing).

   GET  /api/stats                     -> { "visits": 1234, "stars": 56 }
   POST /api/stats {"action":"visit"}  -> counts a visit (each browser sends this once a day)
   POST /api/stats {"action":"star"}   -> adds a star (each browser can star once)

   Privacy: no IP address is stored. To stop one network inflating the totals, each
   address is turned into a one-way code that changes daily and is deleted after two days. */

const crypto = require("crypto");

const TOTALS = { visit: "portfolio:visits", star: "portfolio:stars" };
// Most counted visits and stars per network per day (a school or office shares one address).
const DAILY_LIMIT = { visit: 50, star: 20 };
const LIMIT_TTL = 2 * 24 * 60 * 60;

function database() {
  const env = process.env;
  const urlKey = ["KV_REST_API_URL", "UPSTASH_REDIS_REST_URL"].find((k) => env[k]) ||
    Object.keys(env).find((k) => /(REST_API_URL|REDIS_REST_URL)$/.test(k) && env[k]);
  if (!urlKey) return null;
  const token = env[urlKey.replace(/URL$/, "TOKEN")];
  return token ? { url: env[urlKey].replace(/\/+$/, ""), token } : null;
}

// Runs several Redis commands in one request to Upstash's REST API.
async function redis(db, commands) {
  const r = await fetch(db.url + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + db.token, "Content-Type": "application/json" },
    body: JSON.stringify(commands)
  });
  if (!r.ok) throw new Error("database answered " + r.status);
  return (await r.json()).map((x) => {
    if (x.error) throw new Error(x.error);
    return x.result;
  });
}

const totalsCommand = ["MGET", TOTALS.visit, TOTALS.star];
function totals(values) {
  return { visits: Number(values[0]) || 0, stars: Number(values[1]) || 0 };
}

// Only this site's own pages may add to the totals.
function fromThisSite(req) {
  const origin = req.headers.origin;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch (e) { return false; }
}

function networkCode(req, secret, day) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const ip = req.headers["x-real-ip"] || forwarded || (req.socket && req.socket.remoteAddress) || "unknown";
  return crypto.createHmac("sha256", secret).update(day + "|" + ip).digest("hex").slice(0, 32);
}

function readAction(req) {
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const action = body && body.action;
    return Object.prototype.hasOwnProperty.call(TOTALS, action) ? action : null;
  } catch (e) {
    return null;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const db = database();
  if (!db) return res.status(200).json({ ready: false });

  try {
    if (req.method === "GET" || req.method === "HEAD") {
      const [values] = await redis(db, [totalsCommand]);
      return res.status(200).json(totals(values));
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "GET, POST");
      return res.status(405).json({ error: "Use GET or POST" });
    }
    if (!fromThisSite(req)) return res.status(403).json({ error: "Not from this site" });
    const action = readAction(req);
    if (!action) return res.status(400).json({ error: "action must be \"visit\" or \"star\"" });

    const day = new Date().toISOString().slice(0, 10);
    const limitKey = "portfolio:limit:" + action + ":" + day + ":" + networkCode(req, db.token, day);
    const [used] = await redis(db, [["INCR", limitKey], ["EXPIRE", limitKey, LIMIT_TTL]]);
    const counted = used <= DAILY_LIMIT[action];
    const out = await redis(db, counted ? [["INCR", TOTALS[action]], totalsCommand] : [totalsCommand]);
    return res.status(200).json(Object.assign(totals(out[out.length - 1]), { counted }));
  } catch (e) {
    console.error("stats:", e.message);
    return res.status(502).json({ error: "Database unavailable" });
  }
};
