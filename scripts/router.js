const data = require('./data-provider');
const artists = data.artists();
const galleries = data.galleries();
const paintings = data.paintings();

const jsonMessage = (msg) => {
    return { message: msg };
}

const handleArtists = app => {
    app.get('/api/artists', (req, resp) => { resp.json(artists) });
}

const handleArtistsId = app => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const matches = artists.filter(a => a.ArtistID === req.params.id)
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('Artist ID ' + req.params.id + ' was not found.'))
        }

    });
}

const handleArtistCountry = app => {
    app.get('/api/artists/:country', (req, resp) => {
        const nation = req.params.country.toLowerCase();
        const matches = artists.filter(a => a.Nationality.toLowerCase().includes(nation));
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('There is no artist found from ' + req.params.country + '.'))
        }
    })
}

//This route is here in accordance to the specified routes in the assignment instructions on pg.4
// const handleArtistSpecific = app => {
//     app.get('/api/artists/year/:min/:max/:country', (req, resp) => {
//         const nation = req.params.country.toLowerCase();
//         const matches = artists.filter(a =>
//             a.Nationality.toLowerCase().includes(nation) &&
//             Number(a.YearOfBirth) >= Number(req.params.min) && Number(a.YearOfDeath) <= Number(req.params.max));
//         if (matches.length > 0) {
//             resp.json(matches)
//         } else {
//             resp.json(jsonMessage('no matches found.'))
//         }
//     })
// }


//This route is here in accordance to the links used to test the API's in the assignment instructions on pg.5, 
// specifically the link where country is placed before the years 
const handleArtistSpecificA = app => {
    app.get('/api/artists/year/:country/:min/:max', (req, resp) => {
        const nation = req.params.country.toLowerCase();
        const matches = artists.filter(a =>
            a.Nationality.toLowerCase().includes(nation) &&
            Number(a.YearOfBirth) >= Number(req.params.min) && Number(a.YearOfDeath) <= Number(req.params.max));
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('no matches found.'))
        }
    })
}

const handleGalleries = app => {
    app.get('/api/galleries', (req, resp) => { resp.json(galleries) });
}

const handleGalleriesId = app => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const matches = galleries.filter(g => g.GalleryID === Number(req.params.id))
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('Gallery ID ' + req.params.id + ' not found.'))
        }

    });
}

const handleGalleryCountry = app => {
    app.get('/api/galleries/:country', (req, resp) => {
        const nation = req.params.country.toLowerCase();
        const matches = galleries.filter(g => g.GalleryCountry.toLowerCase().includes(nation));
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('There is no gallery found from ' + req.params.country + '.'))
        }
    })
}

const handlePaintings = app => {
    app.get('/api/paintings', (req, resp) => { resp.json(paintings) });
}

const handlePaintingsId = app => {
    app.get('/api/painting/:id', (req, resp) => {
        const matches = paintings.filter(p => p.paintingID === Number(req.params.id))
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('Painting ID ' + req.params.id + ' not found.'))
        }

    });
}

const handlePaintingsTitle = app => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const ptitle = req.params.text.toLowerCase();
        const matches = paintings.filter(p => p.title.toLowerCase().includes(ptitle));
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('There is no painting title including the text ' + req.params.text + '.'))
        }
    })
}

const handlePaintingYear = app => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const matches = paintings.filter(p => p.yearOfWork >= Number(req.params.min)
            && p.yearOfWork <= Number(req.params.max));
        if (matches.length > 0) {
            resp.json(matches)
        } else {
            resp.json(jsonMessage('There is no painting released between ' + req.params.min + ' and ' + req.params.max + '.'))
        }
    })
}


module.exports = {
    handleArtists, handleGalleries, handlePaintings, handleArtistsId, handleGalleriesId,
    handlePaintingsId, handleArtistCountry, handleGalleryCountry, handlePaintingsTitle,
    handlePaintingYear, handleArtistSpecificA
    //handleArtistSpecific,
}
