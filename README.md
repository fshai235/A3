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
- [/api/paintings](https://a3-koo4.onrender.com/api/paintings) 
- [/api/painting/433](https://a3-koo4.onrender.com/api/painting/433) 
- [/api/painting/sdfds](https://a3-koo4.onrender.com/api/painting/sdfds) 
- [/api/painting/43374534856](https://a3-koo4.onrender.com/api/painting/43374534856) 
- [/api/painting/gallery/7](https://a3-koo4.onrender.com/api/painting/gallery/7) 
- [/api/painting/gallery/43374534856](https://a3-koo4.onrender.com/api/painting/gallery/43374534856) 
- [/api/painting/artist/106](https://a3-koo4.onrender.com/api/painting/artist/106) 
- [/api/painting/artist/43374534856](https://a3-koo4.onrender.com/api/painting/artist/43374534856) 
- [/api/painting/year/1850/1900](https://a3-koo4.onrender.com/api/painting/year/1850/1900) 
- [/api/painting/year/1900/1850](https://a3-koo4.onrender.com/api/painting/year/1900/1850) 
- [/api/painting/year/2200/2400](https://a3-koo4.onrender.com/api/painting/year/2200/2400) 
- [/api/painting/title/self](https://a3-koo4.onrender.com/api/painting/title/self) 
- [/api/painting/title/dfjkghdfkgh](https://a3-koo4.onrender.com/api/painting/title/dfjkghdfkgh) 
- [/api/artists](https://a3-koo4.onrender.com/api/artists) 
- [/api/painting/artists/Netherlands](https://a3-koo4.onrender.com/api/artists/Netherlands) 
- [/api/artists/sdfjjsdf](https://a3-koo4.onrender.com/api/artists/sdfjjsdf) 
- [/api/artists/year/France/1800/1900](https://a3-koo4.onrender.com/api/artists/year/France/1800/1900)  
- [/api/artists/year/dsfdskj/1800/1900](https://a3-koo4.onrender.com/api/artists/year/dsfdskj/1800/1900) 
- [/api/artists/year/France/1900/1700](https://a3-koo4.onrender.com/api/artists/year/France/1900/1700) 
- [/api/galleries](https://a3-koo4.onrender.com/api/galleries) 
- [/api/galleries/france](https://a3-koo4.onrender.com/api/galleries/france) 
- [/api/galleries/kcvhvxchbkcj](https://a3-koo4.onrender.com/api/galleries/kcvhvxchbkcj) 
