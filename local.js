import http from 'node:http';
import handler from './api/wave.js';

http.createServer((req, res) => {
  if (req.url !== '/api/wave') return res.writeHead(404).end();
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    req.body = body;
    res.status = (code) => ((res.statusCode = code), res);
    res.json = (data) => res.end(JSON.stringify(data));
    handler(req, res);
  });
}).listen(3000, () => console.log('http://localhost:3000/api/wave'));