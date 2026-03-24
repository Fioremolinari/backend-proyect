const UserRoutes = require('express').Router()
const { registerUser, loginUser, getUsers, getFavoriteMovies, updateFavoriteMovies, deleteFavoriteMovies, changeUserRole, deleteUser } = require('../controllers/user')
const { isAuth }  = require('../../middlewares/isAuth')
const { isAdmin } = require('../../middlewares/isAdmin')
const {uploadUsers, upload} = require('../../middlewares/file');



UserRoutes.post('/register', uploadUsers.single('photo'), registerUser);
UserRoutes.post('/login', loginUser);
UserRoutes.get('/', isAuth , getUsers);
UserRoutes.post('/favorites', isAuth, updateFavoriteMovies);
UserRoutes.get('/favorites', isAuth, getFavoriteMovies);
UserRoutes.delete('/favorites/:id', isAuth, deleteFavoriteMovies);
UserRoutes.put('/role/:id', isAuth, isAdmin, changeUserRole);
UserRoutes.delete('/:id', isAuth, deleteUser);

module.exports = UserRoutes