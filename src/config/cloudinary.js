const cloudinary = require ("cloudinary").v2;

const connectCloudinary = () => {
    try {
    cloudinary.config({
        cloud_name: process.env.CLOUD_NAME,
        api_key: process.env.API_KEY,
        api_secret: process.env.API_SECRET
})
    console.log("conectamos con exito a cloudinary")
        
    } catch (error) {
        console.log("no se puede conectar con cloudinary")
    }
}

module.exports = {connectCloudinary};
