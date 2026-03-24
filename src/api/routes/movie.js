const {uploadUsers, upload} = require('../../middlewares/file');
const { isAdmin } = require('../../middlewares/isAdmin');
const { isAuth } = require('../../middlewares/isAuth');
const {getMovies} = require('../controllers/movie')
const {postMovies} = require('../controllers/movie')
const {updateMovies} = require('../controllers/movie')
const {deleteMovies} = require('../controllers/movie')




const moviesRoutes = require('express').Router();

moviesRoutes.get("/", isAuth, getMovies);
moviesRoutes.post("/", isAuth, isAdmin, upload.single("imagen") , postMovies);
moviesRoutes.put("/:id", isAuth, isAdmin, updateMovies);
moviesRoutes.delete("/:id", isAuth, isAdmin, deleteMovies);


module.exports = moviesRoutes;