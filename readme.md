# COMP-3512 Assignment 3

This assignment provides you with an opportunity to create an API in Node. The assignment APIs will also allow you to make use of the different JavaScript array functions.

Created by Konstantin Kirikeza

## Built With

- Node.js – JavaScript runtime
- Node's built-in `http` module – HTTP server and routing (no frameworks)
- JSON files – data storage for paintings, artists and galleries

## Hosted with

- Self hosted linux server
- Dockerized container
- Cloudflare tunnel for domain

## API Endpoints

| Endpoint                               | Description                                                                                 | Example                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `/api/paintings`                       | Returns all paintings                                                                       | `/api/paintings`                          |
| `/api/painting/:id`                    | Returns the painting with the given id                                                      | `/api/painting/441`                       |
| `/api/painting/gallery/:id`            | Returns all paintings in the given gallery                                                  | `/api/painting/gallery/3`                 |
| `/api/painting/artist/:id`             | Returns all paintings by the given artist                                                   | `/api/painting/artist/129`                |
| `/api/painting/year/:min/:max`         | Returns all paintings with a `yearOfWork` between min and max                               | `/api/painting/year/1850/1900`            |
| `/api/painting/title/:text`            | Returns all paintings whose title contains the text (case insensitive)                      | `/api/painting/title/water`               |
| `/api/artists`                         | Returns all artists                                                                         | `/api/artists`                            |
| `/api/artists/:country`                | Returns all artists from the given country (case insensitive)                               | `/api/artists/netherlands`                |
| `/api/artists/year/:min/:max/:country` | Returns all artists from the given country who lived between min and max (case insensitive) | `/api/artists/year/1800/1950/netherlands` |
| `/api/artists/year/:country/:min/:max` | Same as above with the country first (the order used in the assignment test links)          | `/api/artists/year/France/1800/1900`      |
| `/api/galleries`                       | Returns all galleries                                                                       | `/api/galleries`                          |
| `/api/galleries/:country`              | Returns all galleries in the given country (case insensitive)                               | `/api/galleries/france`                   |

## Test Links

### Assignment Test Links

- [/api/paintings](https://a3.kkirikez.ca/api/paintings)
- [/api/painting/433](https://a3.kkirikez.ca/api/painting/433)
- [/api/painting/sdfds](https://a3.kkirikez.ca/api/painting/sdfds)
- [/api/painting/43374534856](https://a3.kkirikez.ca/api/painting/43374534856)
- [/api/painting/gallery/7](https://a3.kkirikez.ca/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://a3.kkirikez.ca/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://a3.kkirikez.ca/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://a3.kkirikez.ca/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://a3.kkirikez.ca/api/painting/year/1850/1900)
- [/api/painting/year/1900/1850](https://a3.kkirikez.ca/api/painting/year/1900/1850)
- [/api/painting/year/2200/2400](https://a3.kkirikez.ca/api/painting/year/2200/2400)
- [/api/painting/title/self](https://a3.kkirikez.ca/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://a3.kkirikez.ca/api/painting/title/dfjkghdfkgh)
- [/api/artists](https://a3.kkirikez.ca/api/artists)
- [/api/artists/Netherlands](https://a3.kkirikez.ca/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://a3.kkirikez.ca/api/artists/sdfjjsdf)
- [/api/artists/year/France/1800/1900](https://a3.kkirikez.ca/api/artists/year/France/1800/1900)
- [/api/artists/year/dsfdskj/1800/1900](https://a3.kkirikez.ca/api/artists/year/dsfdskj/1800/1900)
- [/api/artists/year/France/1900/1700](https://a3.kkirikez.ca/api/artists/year/France/1900/1700)
- [/api/galleries](https://a3.kkirikez.ca/api/galleries)
- [/api/galleries/france](https://a3.kkirikez.ca/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://a3.kkirikez.ca/api/galleries/kcvhvxchbkcj)

### Paintings

- [All paintings](https://a3.kkirikez.ca/api/paintings)
- [Painting by id](https://a3.kkirikez.ca/api/painting/441)
- [Paintings by gallery](https://a3.kkirikez.ca/api/painting/gallery/3)
- [Paintings by artist](https://a3.kkirikez.ca/api/painting/artist/129)
- [Paintings by year range](https://a3.kkirikez.ca/api/painting/year/1850/1900)
- [Paintings by title](https://a3.kkirikez.ca/api/painting/title/water)

### Artists

- [All artists](https://a3.kkirikez.ca/api/artists)
- [Artists by country](https://a3.kkirikez.ca/api/artists/netherlands)
- [Artists by year range and country](https://a3.kkirikez.ca/api/artists/year/1800/1950/netherlands)

### Galleries

- [All galleries](https://a3.kkirikez.ca/api/galleries)
- [Galleries by country](https://a3.kkirikez.ca/api/galleries/canada)

### Error Cases

- [Unknown route (404)](https://a3.kkirikez.ca/api/nothing)
- [Missing painting id (400)](https://a3.kkirikez.ca/api/painting)
- [Painting not found (404)](https://a3.kkirikez.ca/api/painting/999999)
- [Non-numeric years (400)](https://a3.kkirikez.ca/api/painting/year/abc/def)
- [Missing country (400)](https://a3.kkirikez.ca/api/artists/year/1800/1950)

ReadMe created with [readme.so](https://readme.so/)
