const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>11111</h1>');
});

const port = process.env.PORT || 10000;

server.listen(port, () => {
  console.log('Server running at http://localhost:' + port);
});
