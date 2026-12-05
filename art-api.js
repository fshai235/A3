const express = require('express');
const app = express();

const router = require('./scripts/router');
router.handleArtists(app);
router.handleGalleries(app);
router.handlePaintings(app);
router.handleArtistsId(app);
router.handleGalleriesId(app);
router.handlePaintingsId(app);
router.handleArtistCountry(app);
router.handleGalleryCountry(app);
router.handlePaintingsTitle(app);
router.handlePaintingYear(app);
//The route below was specified by the assignment but was never tested
//router.handleArtistSpecific(app);
router.handleArtistSpecificA(app);

let port = 8080;
app.listen(port, () => {
    console.log("Server running at port=" + port);
})