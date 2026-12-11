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
      if (resource === "painting") {
        if (a === "gallery" && n === 4) {
          return sendJson(res, 200, { message: "/api/painting/gallery/id" });
        }
        if (a === "artist" && n === 4) {
          return sendJson(res, 200, { message: "/api/painting/artist/id" });
        }
        if (a === "year" && n === 5) {
          return sendJson(res, 200, { message: "/api/painting/year/min/max" });
        }
        if (a === "title" && n === 4) {
          return sendJson(res, 200, { message: "/api/painting/title/text" });
        }
        if (n === 3) {
          return sendJson(res, 200, { message: "/api/painting/id" });
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }
      if (resource === "paintings") {
        if (resource === "paintings" && n === 2) {
          return sendJson(res, 200, { message: "/api/paintings" });
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }
      if (resource === "artists") {
        if (n === 2) {
          return sendJson(res, 200, { message: "/api/artists" });
        }
        if (a === "year" && n === 6) {
          return sendJson(res, 200, {
            message: "/api/artists/year/min/max/country",
          });
        }
        if (n === 3) {
          return sendJson(res, 200, { message: "/api/artists/country" });
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }
      if (resource === "galleries") {
        if (n === 2) {
          return sendJson(res, 200, { message: "/api/galleries" });
        }
        if (n === 3) {
          return sendJson(res, 200, { message: "/api/galleries/country" });
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }
      if (pathname === "/api") {
        // Some of the API's I have worked on returned documentation when the base route was sent, I think that would be cool here
        return sendJson(res, 200, {
          message: "Base API (documentation later)",
        });
      } else {
        return sendJson(res, 404, { message: "API Route Not Found" });
      }
    }
    return sendJson(res, 404, { message: "API Route Not Found" });
  } catch {
    return sendJson(res, 403, { message: "API Route Not Allowed" });
  }
});

server.listen(port, () => {
  console.log("Server running at port=" + port);
});
