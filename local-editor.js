const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 4173;
const ROOT = __dirname;
const MEDIA_DIR = path.join(ROOT, "media");
const DATA_FILE = path.join(ROOT, "data.json");

if (!fs.existsSync(MEDIA_DIR)) {
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime"
};

function sanitizeFilename(name) {
  const base = path.basename(name || "file").replace(/[^a-zA-Z0-9._-]/g, "_");
  return `${Date.now()}_${base.slice(-60)}`;
}

function readBodyBuffer(req, maxBytes = 100 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("File terlalu besar (maks 100MB untuk GitHub)"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const pathname = urlObj.pathname;

  // Local editor API (only active when running edit-web.bat on 127.0.0.1)
  if (pathname === "/api/ping" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, mode: "local-editor" });
  }

  if (pathname === "/api/save-data" && req.method === "POST") {
    try {
      const buf = await readBodyBuffer(req, 5 * 1024 * 1024);
      const parsed = JSON.parse(buf.toString("utf8"));
      fs.writeFileSync(DATA_FILE, JSON.stringify(parsed, null, 2) + "\n", "utf8");
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === "/api/upload-media" && req.method === "POST") {
    try {
      const rawName = req.headers["x-filename"] || "upload.bin";
      const safeName = sanitizeFilename(decodeURIComponent(String(rawName)));
      const buf = await readBodyBuffer(req, 100 * 1024 * 1024);
      fs.writeFileSync(path.join(MEDIA_DIR, safeName), buf);
      return sendJson(res, 200, { ok: true, path: `media/${safeName}` });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === "/api/spotify-meta" && req.method === "POST") {
    try {
      const buf = await readBodyBuffer(req, 64 * 1024);
      const { url } = JSON.parse(buf.toString("utf8"));
      const m = String(url || "").match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|track|album)\/([a-zA-Z0-9]+)/i);
      if (!m) return sendJson(res, 400, { ok: false, error: "Link Spotify tidak valid" });

      const kind = m[1].toLowerCase();
      const id = m[2];
      const embedRes = await fetch(`https://open.spotify.com/embed/${kind}/${id}`, {
        headers: { "User-Agent": "Mozilla/5.0" }
      });
      if (!embedRes.ok) throw new Error("Gagal mengambil data Spotify");
      const html = await embedRes.text();
      const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
      if (!match) throw new Error("Metadata Spotify tidak ditemukan");

      const parsed = JSON.parse(match[1]);
      const entity = parsed?.props?.pageProps?.state?.data?.entity;
      if (!entity) throw new Error("Entity Spotify kosong");

      const fallbackCover =
        entity?.coverArt?.sources?.[0]?.url ||
        entity?.visualIdentity?.image?.[0]?.url ||
        "";

      let tracks = [];
      if (Array.isArray(entity.trackList) && entity.trackList.length) {
        tracks = entity.trackList.slice(0, 30).map((t) => ({
          title: t.title || "Unknown Track",
          artist: (t.subtitle || entity.subtitle || entity.name || "Unknown Artist").replace(/\u00a0/g, " "),
          uri: t.uri || "",
          previewUrl: t.audioPreview?.url || "",
          cover: t.coverArt?.sources?.[0]?.url || fallbackCover
        }));
      } else {
        const artistName = Array.isArray(entity.artists)
          ? entity.artists.map((a) => a.name).join(", ")
          : (entity.subtitle || "Spotify");
        tracks = [{
          title: entity.name || entity.title || "Unknown Track",
          artist: artistName.replace(/\u00a0/g, " "),
          uri: entity.uri || `spotify:${kind}:${id}`,
          previewUrl: entity.audioPreview?.url || "",
          cover: fallbackCover
        }];
      }

      return sendJson(res, 200, {
        ok: true,
        playlistName: entity.name || "",
        cover: fallbackCover,
        tracks
      });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  if (pathname === "/api/delete-media" && req.method === "POST") {
    try {
      const buf = await readBodyBuffer(req, 64 * 1024);
      const { filePath } = JSON.parse(buf.toString("utf8"));
      if (typeof filePath === "string" && filePath.startsWith("media/")) {
        const target = path.resolve(ROOT, filePath);
        if (target.startsWith(MEDIA_DIR) && fs.existsSync(target)) {
          fs.unlinkSync(target);
        }
      }
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: err.message });
    }
  }

  // Static file serving with Range support for smooth MP4 seeking
  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const fullPath = path.resolve(ROOT, relPath);
  if (!fullPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(fullPath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";
    const range = req.headers.range;

    if (range) {
      const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
      const start = parseInt(startStr, 10);
      const end = endStr ? parseInt(endStr, 10) : stat.size - 1;
      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Accept-Ranges": "bytes",
        "Content-Length": end - start + 1,
        "Content-Type": contentType
      });
      fs.createReadStream(fullPath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Length": stat.size,
        "Content-Type": contentType,
        "Cache-Control": "no-cache"
      });
      fs.createReadStream(fullPath).pipe(res);
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`LOCAL_EDITOR_READY http://127.0.0.1:${PORT}/?admin=1`);
});
