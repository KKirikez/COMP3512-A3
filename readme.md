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
- NGINX reverse proxy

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
| `/api/galleries`                       | Returns all galleries                                                                       | `/api/galleries`                          |
| `/api/galleries/:country`              | Returns all galleries in the given country (case insensitive)                               | `/api/galleries/canada`                   |

ReadMe created with [readme.so](https://readme.so/)
