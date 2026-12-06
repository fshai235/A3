# COMP 3512 - Fall 2026 
Assignment 3 - Node API
## Overview
In this assignment, various APIs are handled using the provided JSON files - artists.json, galleries.json, and paintings-nested.json - where the page results in filtered JSON data. It makes use of Node and express to manage the different routes.

## Main Files
| File                  | Description                                                                                                         |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| art-api.js            | Where the server code is contained. It fetches the route modules and listens at the designated port.                |
| router.js             | Handles each route by fetching the parsed data, filtering them to return the necessary JSON data, and exports them. |
| data-provider.js      | Fetches the three JSON files and reads, parses, and exports them.                                                   |

## API Test Links
