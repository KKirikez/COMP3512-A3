const http = require("http");

const port = 8080;

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  console.log(`API From ${req.url}`);

  if (req.url.startsWith("/api")) {
    return sendJson(res, 200, { message: "API Route" });
  }

  sendJson(res, 404, { message: "API Route Not Found" });
});

server.listen(port, () => {
  console.log("Server running at port=" + port);
});
