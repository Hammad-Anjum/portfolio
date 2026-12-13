import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"
import { execFileSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import next from "next"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_PATH = path.join(__dirname, "data", "portfolio.json")
const ENV_PATHS = [path.join(__dirname, ".env.local"), path.join(__dirname, ".env")]
const COOKIE_NAME = "portfolio_admin_session"
const SESSION_SECRET = crypto.randomBytes(32)

const port = Number(process.env.PORT || 3000)
const hostname = process.env.HOSTNAME || "localhost"

function readAdminPassword() {
  for (const envPath of ENV_PATHS) {
    if (!fs.existsSync(envPath)) continue
    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/)
    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (!line || line.startsWith("#")) continue
      const eq = line.indexOf("=")
      if (eq === -1) continue
      const key = line.slice(0, eq).trim()
      if (key !== "ADMIN_PASSWORD") continue
      let val = line.slice(eq + 1).trim()
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1)
      }
      if (val) return val
    }
  }
  return process.env.ADMIN_PASSWORD || ""
}

function expectedToken(adminPassword) {
  return crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(adminPassword)
    .digest("hex")
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a))
  const bufB = Buffer.from(String(b))
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

function parseCookies(cookieHeader = "") {
  const out = {}
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=")
    if (idx === -1) continue
    const k = part.slice(0, idx).trim()
    const v = part.slice(idx + 1).trim()
    if (k) out[k] = decodeURIComponent(v)
  }
  return out
}

function isAuthenticated(req) {
  const adminPassword = readAdminPassword()
  if (!adminPassword) return false
  const cookies = parseCookies(req.headers.cookie || "")
  const token = cookies[COOKIE_NAME]
  if (!token) return false
  return safeEqual(token, expectedToken(adminPassword))
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders,
  })
  res.end(body)
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ""
    req.on("data", (chunk) => {
      raw += chunk
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error("Payload too large"))
        req.destroy()
      }
    })
    req.on("end", () => {
      if (!raw) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error("Invalid JSON body"))
      }
    })
    req.on("error", reject)
  })
}

function resolveGitBinary() {
  const candidates = [
    "/Library/Developer/CommandLineTools/usr/bin/git",
    "/opt/homebrew/bin/git",
    "/usr/local/bin/git",
    "git",
  ]
  for (const bin of candidates) {
    if (bin === "git" || fs.existsSync(bin)) return bin
  }
  return "git"
}

const REQUIRED_ARRAY_KEYS = [
  "experiments",
  "projects",
  "learningRepos",
  "certifications",
  "communityRoles",
  "eventHighlights",
  "workExperience",
  "education",
  "toolbox",
]

function validatePortfolioData(data) {
  if (!data || typeof data !== "object") return "Body must be a JSON object."
  if (!data.socials || typeof data.socials !== "object") {
    return "Missing socials configuration."
  }
  for (const key of REQUIRED_ARRAY_KEYS) {
    if (!Array.isArray(data[key])) {
      return `Expected "${key}" to be an array.`
    }
  }
  return null
}

async function handleAdminApi(req, res, pathname) {
  const normalized = pathname.replace(/\/+$/, "")

  if (normalized === "/api/admin/session" && req.method === "GET") {
    const hasPasswordConfigured = Boolean(readAdminPassword())
    return sendJson(res, 200, {
      available: true,
      authenticated: isAuthenticated(req),
      hasPasswordConfigured,
    })
  }

  if (normalized === "/api/admin/login" && req.method === "POST") {
    const adminPassword = readAdminPassword()
    if (!adminPassword) {
      return sendJson(res, 500, {
        error: "ADMIN_PASSWORD is empty in .env. Set it first and try again.",
      })
    }
    const body = await readJsonBody(req)
    const submitted = typeof body.password === "string" ? body.password : ""
    if (!submitted || !safeEqual(submitted, adminPassword)) {
      return sendJson(res, 401, { error: "Wrong password." })
    }
    const token = expectedToken(adminPassword)
    const cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800`
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": cookie })
  }

  if (normalized === "/api/admin/logout" && req.method === "POST") {
    const cookie = `${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": cookie })
  }

  if (!isAuthenticated(req)) {
    return sendJson(res, 401, { error: "Not logged in." })
  }

  if (normalized === "/api/admin/data" && req.method === "GET") {
    const raw = fs.readFileSync(DATA_PATH, "utf8")
    return sendJson(res, 200, JSON.parse(raw))
  }

  if (normalized === "/api/admin/data" && req.method === "PUT") {
    const body = await readJsonBody(req)
    const err = validatePortfolioData(body)
    if (err) return sendJson(res, 400, { error: err })

    const formatted = JSON.stringify(body, null, 2) + "\n"
    const tmpPath = `${DATA_PATH}.tmp`
    fs.writeFileSync(tmpPath, formatted, "utf8")
    fs.renameSync(tmpPath, DATA_PATH)

    return sendJson(res, 200, {
      ok: true,
      savedAt: new Date().toISOString(),
    })
  }

  if (normalized === "/api/admin/publish" && req.method === "POST") {
    const body = await readJsonBody(req)
    const message =
      typeof body.message === "string" && body.message.trim()
        ? body.message.trim()
        : "Update portfolio entries"

    const git = resolveGitBinary()
    try {
      const diff = execFileSync(git, ["status", "--porcelain", "data/portfolio.json"], {
        cwd: __dirname,
        encoding: "utf8",
      }).trim()

      if (!diff) {
        return sendJson(res, 200, {
          ok: true,
          message: "data/portfolio.json is already clean and up to date.",
        })
      }

      execFileSync(git, ["add", "data/portfolio.json"], { cwd: __dirname })
      execFileSync(git, ["commit", "-m", message], { cwd: __dirname })
      execFileSync(git, ["push", "origin", "main"], { cwd: __dirname })

      return sendJson(res, 200, {
        ok: true,
        message: "Committed and pushed data/portfolio.json to origin/main.",
      })
    } catch (e) {
      return sendJson(res, 500, {
        error: e instanceof Error ? e.message : "Git publish failed.",
      })
    }
  }

  return sendJson(res, 404, { error: "Unknown admin route." })
}

const app = next({ dev: true, hostname, port })
const handle = app.getRequestHandler()

await app.prepare()
const upgrade = app.getUpgradeHandler()

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`)
    if (url.pathname.startsWith("/api/admin")) {
      await handleAdminApi(req, res, url.pathname)
      return
    }
    await handle(req, res)
  } catch (err) {
    console.error(err)
    if (!res.headersSent) {
      sendJson(res, 500, { error: "Internal server error." })
    }
  }
})

server.on("upgrade", (req, socket, head) => {
  upgrade(req, socket, head)
})

server.listen(port, hostname, () => {
  console.log(`> Ready on http://${hostname}:${port}`)
  console.log(`> Admin panel ready on http://${hostname}:${port}/admin`)
})
