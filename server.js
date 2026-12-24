const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const fs = require('fs');
const path = require('path');
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();
const port = process.env.NODE_PORT || process.env.PORT || 8004;
app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    const { pathname, query } = parsedUrl;
    if (pathname.startsWith('/.well-known')) {
      const wellKnownDir = path.join(process.cwd(), '.well-known') + path.sep;
      const filePath = path.join(process.cwd(), pathname.substring(1));
      // Block paths such as /.well-known/../.env
      if (!filePath.startsWith(wellKnownDir)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      try {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(fileContent);
        return;
      } catch (error) {
        console.error(error);
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
    }
    handle(req, res, parsedUrl);
  }).listen(port, "127.0.0.1", (err) => {
    if (err) throw err;
  });
});