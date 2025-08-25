// index.js
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.appendFileSync('visits.log', `Visited at ${new Date()}\n`);
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from the Toy Factory!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
