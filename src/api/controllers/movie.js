
const { deleteFile } = require('../../utils/deletefile');
const Movie = require('../models/movie')


// recoger pelis de bbdd

const getMovies = async (req, res, next) => {
    try {
       const movies = await Movie.find();
       return res.status(200).json(movies)
    } catch (error) {
        return res.status(400).json("error")
    }
}


const postMovies = async (req, res) => {
    try {
        const newMovie = new Movie(req.body);

        if (req.file) {
            newMovie.imagen = req.file.path
        }


        const movieSaved = await newMovie.save();
        return res.status(201).json(movieSaved);
    } catch (error) {
        console.log(error);
        return res.status(400).json("error")
    }
}


const updateMovies = async (req, res, next) => {
  try {
    const { id } = req.params;

    const newMovie = new Movie(req.body);

    newMovie_id = id;

    const movieUpdate = await Movie.findByIdAndUpdate(
      id,
      req.body,               
      { returnDocument: 'after' }
    );

    if (!movieUpdate) {
      return res.status(404).json({ error: "Movie not found" });
    }

    return res.status(200).json(movieUpdate);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ error: error.message });
  }
};


const deleteMovies = async (req, res, next) => {
    try {
        const {id} = req.params;
        
        const movieDelate = await Movie.findByIdAndDelate(id);

        deleteFile(movieDelate.imagen);

        return res.status(200).json({
            message: "Elemento eliminado",
            elemento: movieDelate
        })
    } catch (error) {
        return res.status(400).json("error")
    }
}

module.exports = {
    getMovies,
    postMovies,
    updateMovies,
    deleteMovies,
}