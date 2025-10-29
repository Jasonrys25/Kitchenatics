const express = require('express');
const app = express();
const connectDatabase = require('./config/database')
const cloudinary = require('cloudinary');

require('dotenv').config({path: './config/.env'})

app.use(express.json());

connectDatabase();
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});