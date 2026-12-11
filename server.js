const http = require("http");

const port = 8080;

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  console.log(`API From ${req.url}`);

  const { pathname } = new URL(req.url, "http://localhost");
  const [base, resource, id] = pathname.split("/").filter(Boolean);

  if (base !== "api") {
    return sendJson(res, 404, { message: "Not Found" });
  }

  if (!resource) {
    return sendJson(res, 200, { message: "API Route" });
  }

  if (resource === "paintings") {
    return sendJson(res, 200, { message: "paintings" });
  }

  if (resource === "painting" && id) {
    return sendJson(res, 200, { message: `painting ${id}` });
  }

  if (resource === "gallery" && id) {
    return sendJson(res, 200, { message: `gallery ${id}` });
  }

  sendJson(res, 404, { message: "API Route Not Found" });
});

server.listen(port, () => {
  console.log("Server running at port=" + port);
});
