const {getMovies} = require('../controllers/movie')
const {postMovies} = require('../controllers/movie')
const {updateMovies} = require('../controllers/movie')
const {delateMovies} = require('../controllers/movie')




const moviesRoutes = require('express').Router();

moviesRoutes.get("/", getMovies);
moviesRoutes.post("/", postMovies);
moviesRoutes.put("/:id", updateMovies);
moviesRoutes.delete("/:id", delateMovies);


module.exports = moviesRoutes;