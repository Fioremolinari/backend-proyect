const UserRoutes = require('express').Router()
const { registerUser, loginUser, getUsers } = require('../controllers/user')
const { isAuth }  = require('../../middlewares/isAuth')

UserRoutes.post('/register', registerUser);
UserRoutes.post('/login', loginUser);
UserRoutes.get('/', isAuth , getUsers);

module.exports = UserRoutes