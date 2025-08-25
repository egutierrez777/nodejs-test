const http = require('http');
const port = process.env.PORT || 8080;
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Hola desde S2I en OpenShift!\n');
});
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
