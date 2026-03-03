const mongoose = require('mongoose');
const Movie = require('../../api/models/movie.js')
const movies = require('../../data/data.js')

const lanzarSemilla = async () =>  {

    try {
       await mongoose.connect("mongodb+srv://fiorellamolinari_ddbb:v5ZjlOlVaXkSxMyo@cluster0.bh0umau.mongodb.net/moviesDB?retryWrites=true&w=majority");
        
       // eleiminar colection
       await Movie.collection.drop();
       console.log(" pelis eliminadas");
       //
       await Movie.insertMany(movies);
       console.log("pelis introducidas");
       await mongoose.disconnect();
       console.log("desconectamos de la base de datos");
    } catch (error) {
        console.log('error en seed', error)
        
    }
}

lanzarSemilla();

module.exports = lanzarSemilla
