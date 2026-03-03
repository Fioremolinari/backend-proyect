    const mongoose = require ('mongoose');

    const connectDB = async () => {
        try {
            const connect = await mongoose.connect(process.env.DB_URL);
            console.log("conectado con exito");
            console.log("Base conectada:", connect.connection.name);
            console.log("Cluster host:", connect.connection.host);
            
        } catch (error) {
            console.log("fallo en la coonexion con la BBDD");
            
        }
    }

    module.exports = { connectDB }

    