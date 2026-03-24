const cloudinary = require("cloudinary").v2;

const deleteFile = (url) => {
    try {

    const array = url.split("/");             
    const filename = array.at(-1).split(".")[0];
    const folder = array.at(-2);              

    const public_id = `${folder}/${filename}`; 
    
    cloudinary.uploader.destroy(public_id, () => {
        console.log("Iamgen eliminada correctamente");
    })
        
    } catch (error) {
        console.error("Error eliminando imagen:", error.message);
 
    }
    
}

module.exports = { deleteFile }