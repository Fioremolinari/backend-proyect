const User = require('../models/user')
const bcrypt = require('bcrypt');
const { generateToken } = require('../../utils/jwt')

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userDuplicated = await User.findOne({ email })
    if (userDuplicated) {
        return res.status(400).json("Ya tienes una cuenta activa con nosotros");
    }

    const user = new User({
        username,
        email, 
        password
    })
   
    const userSaved = await user.save()
    return res.status(201).json(userSaved)

  } catch (error) {
      console.log("ERROR COMPLETO:");
  console.log(error);
  console.log("MENSAJE:", error.message);
  console.log("STACK:", error.stack);

  return res.status(400).json({
    message: "Error registrando usuario",
    error: error.message,
  });
  }
}

const loginUser = async (req, res) => {
    try {
            const user = await User.findOne({ email: req.body.email })
    if (!user) {
      return res.status(400).json("Contraseña o usuario incorrectos")
    }

    if (bcrypt.compareSync(req.body.password, user.password)) {
      const token = generateToken(user._id, user.email)
      return res.status(200).json(token)
    } else {
      res.status(400).json("Contraseña o usuario incorrectos") 
    }
    } catch (error) {
       return res.status(400).json({message: "error logeando al usuario", error: error.message}); 
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find()
        return res.status(200).json(users);
    } catch (error) {
        return res.status(400).json("error");
    }
}

module.exports = { registerUser, loginUser, getUsers }