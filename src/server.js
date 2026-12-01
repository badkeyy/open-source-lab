// Unsafe on purpose: the lecture uses this file to show what CodeQL finds.
const http = require('node:http');
const { exec } = require('node:child_process');

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const host = url.searchParams.get('host');

  // Source: a query parameter. Sink: a shell command.
  exec('ping -c 1 ' + host, (err, stdout) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    // Source: a query parameter. Sink: HTML.
    res.end('<h1>Ping ' + host + '</h1><pre>' + stdout + '</pre>');
  });
}).listen(8080);
