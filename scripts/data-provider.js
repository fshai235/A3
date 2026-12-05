const fs = require('fs');
const path = require('path');

const artists = () => {
    const jsonPath = path.join(__dirname, '../data/', 'artists.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(jsonData);
    return data;
}

const galleries = () => {
    const jsonPath = path.join(__dirname, '../data/', 'galleries.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(jsonData);
    return data;
}

const paintings = () => {
    const jsonPath = path.join(__dirname, '../data/', 'paintings-nested.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf8');
    const data = JSON.parse(jsonData);
    return data;
}

module.exports = { artists, galleries, paintings };