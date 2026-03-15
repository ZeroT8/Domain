const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = 8080;
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function sendResponse(res, status, content, contentType) {
  res.writeHead(status, { "Content-Type": contentType });
  res.end(content);
}

function serveFile(reqUrl, res) {
  const parsed = url.parse(reqUrl);
  let filePath = path.join(ROOT_DIR, parsed.pathname);

  if (parsed.pathname === "/") {
    filePath = path.join(ROOT_DIR, "index.html");
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        sendResponse(res, 404, "Not found", "text/plain");
      } else {
        sendResponse(res, 500, "Server error", "text/plain");
      }
      return;
    }

    sendResponse(res, 200, content, contentType);
  });
}

const server = http.createServer((req, res) => {
  serveFile(req.url, res);
});

server.listen(PORT, () => {
  console.log(`Local server running: http://localhost:${PORT}`);
});
