const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const storageMovies = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "Imagenes_movies_API-REST",
        allowedFormats: ["jpg", "jpeg", "png", "gif", "webp"]
    }
})

const upload = multer({storage: storageMovies});

const storageUsers = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "Imagenes_users_API-REST", 
        allowedFormats: ["jpg", "jpeg", "png", "gif", "webp"]
    }
});

const uploadUsers = multer({storage: storageUsers});

module.exports = {upload, uploadUsers};