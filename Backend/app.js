const dotenv = require('dotenv');
dotenv.config();
const express = require('express'); // fixed typo
const cors = require('cors');
const app = express(); // fixed typo

app.use(cors());

app.get('/',  (req, res) => {
    res.send('Hello World!');
});

module.exports = app; // fixed typo