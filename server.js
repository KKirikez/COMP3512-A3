const http = require("http");

const artists = require("./data/artists.json");
const galleries = require("./data/galleries.json");
const paintings = require("./data/paintings-nested.json");

// console.log(artists);
// console.log(galleries);
// console.log(paintings);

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
        if (n === 2) {
          return sendJson(res, 400, { message: "Missing painting id" });
        }
        if (argument === "gallery") {
          if (n === 3) {
            return sendJson(res, 400, { message: "Missing gallery id" });
          }
          if (n === 4) {
            // /api/painting/gallery/id
            // Send painting from gallery ID
            const galleryPaintings = paintings.filter(
              (painting) => painting.gallery.galleryID === Number(parts[3]),
            );
            if (galleryPaintings.length > 0) {
              return sendJson(res, 200, galleryPaintings);
            } else {
              return sendJson(res, 404, { message: "No matching paintings" });
            }
          }
        }
        if (argument === "artist") {
          if (n === 3) {
            return sendJson(res, 400, { message: "Missing artist id" });
          }
          if (n === 4) {
            // /api/painting/artist/id
            // Send paintings by artist ID
            const artistPaintings = paintings.filter(
              (painting) => painting.artist.artistID === Number(parts[3]),
            );
            if (artistPaintings.length > 0) {
              return sendJson(res, 200, artistPaintings);
            } else {
              return sendJson(res, 404, { message: "No matching paintings" });
            }
          }
        }
        if (argument === "year") {
          if (n < 5) {
            return sendJson(res, 400, {
              message: "Missing min and/or max year",
            });
          }
          if (isNaN(parts[3]) || isNaN(parts[4])) {
            return sendJson(res, 400, { message: "Years must be numbers" });
          }
          if (n === 5) {
            // /api/painting/year/min/max
            // Send painting with max and min year
            const yearOfWorkPaintings = paintings.filter(
              (painting) =>
                painting.yearOfWork >= Number(parts[3]) &&
                painting.yearOfWork <= Number(parts[4]),
            );
            if (yearOfWorkPaintings.length > 0) {
              return sendJson(res, 200, yearOfWorkPaintings);
            } else {
              return sendJson(res, 404, { message: "No matching paintings" });
            }
          }
        }
        if (argument === "title") {
          if (n === 3) {
            return sendJson(res, 400, { message: "Missing title text" });
          }
          if (n === 4) {
            // /api/painting/title/text
            // Send painting with title text
            const text = decodeURIComponent(parts[3]).toLowerCase();
            const titlePaintings = paintings.filter((painting) =>
              painting.title.toLowerCase().includes(text),
            );
            if (titlePaintings.length === 0) {
              return sendJson(res, 404, { message: "No paintings found" });
            }
            return sendJson(res, 200, titlePaintings);
          }
        }
        if (n === 3) {
          // /api/painting/441
          // Send painting with ID
          const painting = paintings.find(
            (painting) => painting.paintingID === Number(argument),
          );
          if (!painting) {
            return sendJson(res, 404, { message: "Painting not found" });
          }
          return sendJson(res, 200, painting);
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }

      if (resource === "paintings") {
        if (n === 2) {
          // /api/paintings
          //   Returns all paintings
          return sendJson(res, 200, { message: paintings });
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }

      if (resource === "artists") {
        if (n === 2) {
          // /api/artists
          //   Returns all artists
          return sendJson(res, 200, { message: artists });
        }
        if (argument === "year") {
          if (n < 6) {
            return sendJson(res, 400, {
              message: "Missing min, max and/or country",
            });
          }
          // Accept /year/min/max/country (spec table) and /year/country/min/max (spec test links)
          const [min, max, rawCountry] = isNaN(parts[3])
            ? [parts[4], parts[5], parts[3]]
            : [parts[3], parts[4], parts[5]];
          if (isNaN(min) || isNaN(max)) {
            return sendJson(res, 400, { message: "Years must be numbers" });
          }
          if (n === 6) {
            // /api/artists/year/min/max/country or /api/artists/year/country/min/max
            // Returns artists from a country whose years are between min and max
            const country = decodeURIComponent(rawCountry).toLowerCase();
            const artistYears = artists.filter(
              (artist) =>
                artist.Nationality?.toLowerCase() === country &&
                Number(artist.YearOfBirth) >= Number(min) &&
                Number(artist.YearOfDeath) <= Number(max),
            );
            if (artistYears.length === 0) {
              return sendJson(res, 404, { message: "No artists found" });
            }
            return sendJson(res, 200, artistYears);
          }
        }
        if (n === 3) {
          // /api/artists/country
          // Returns all artists for a country
          const text = decodeURIComponent(argument).toLowerCase();
          const artistCountries = artists.filter(
            (artist) => artist.Nationality?.toLowerCase() === text,
          );
          if (artistCountries.length === 0) {
            return sendJson(res, 404, { message: "No artists found" });
          }
          return sendJson(res, 200, artistCountries);
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }

      if (resource === "galleries") {
        if (n === 2) {
          // /api/galleries
          //   Returns all galleries
          return sendJson(res, 200, { message: galleries });
        }
        if (n === 3) {
          // /api/galleries/country
          // Returns all galleries for a country
          const text = decodeURIComponent(argument).toLowerCase();
          const galleryCountries = galleries.filter(
            (gallery) => gallery.GalleryCountry?.toLowerCase() === text,
          );
          if (galleryCountries.length === 0) {
            return sendJson(res, 404, { message: "No galleries found" });
          }
          return sendJson(res, 200, galleryCountries);
        }
        return sendJson(res, 404, { message: "API Route Not Found" });
      }

      if (n === 1) {
        return sendJson(res, 200, {
          message: "Missing arguments, check documentation",
        });
      }
    }

    return sendJson(res, 404, { message: "API Route Not Found" });
  } catch {
    return sendJson(res, 500, { message: "Internal Server Error" });
  }
});

server.listen(port, () => {
  console.log("Server running at port=" + port);
});
