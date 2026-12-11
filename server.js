const http = require("http");

const port = 8080;

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  console.log(`API From ${req.url}`);

  try {
    const pathname = req.url.split("?")[0];
    const parts = pathname.split("/").filter(Boolean);
    const [base, resource, argument] = parts;
    const n = parts.length;

    if (base === "api") {
      return sendJson(res, 200, { message: "Found!" });
    }
    sendJson(res, 404, { message: "API Route Not Found" });
  } catch {
    sendJson(res, 403, { message: "API Route Not Allowed" });
  }
});

server.listen(port, () => {
  console.log("Server running at port=" + port);
});
