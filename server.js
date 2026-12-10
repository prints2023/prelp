const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname);
const PORT = 8080;
const mime = { '.html':'text/html', '.mp4':'video/mp4', '.jpg':'image/jpeg', '.png':'image/png', '.css':'text/css', '.js':'application/javascript', '.json':'application/json' };
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {
      'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
      'Content-Length': st.size,
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, () => console.log(`prelp serving at http://127.0.0.1:${PORT}`));
