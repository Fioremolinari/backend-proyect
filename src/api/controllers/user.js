const User = require('../models/user')
const bcrypt = require('bcrypt');
const { generateToken } = require('../../utils/jwt')
const Movie = require('../models/movie')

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
   
    if (req.file) {
      newUser.photo = req.file.path;
    }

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

    console.log("Password que envía el usuario:", req.body.password);
    console.log("Password en la DB (hash):", user.password);

    if (bcrypt.compareSync(req.body.password, user.password)) {
      const token = generateToken(user._id, user.email)
      return res.status(200).json(token)
    } else {
      res.status(400).json("Contraseña incorrectos") 
    }
    } catch (error) {
       return res.status(400).json({message: "error logeando al usuario", error: error.message}); 
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find()
        return res.status(200).json(req.user);
    } catch (error) {
        return res.status(400).json("error");
    }
}

const getFavoriteMovies = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("favoriteMovies");

    return res.status(200).json(user.movies);
  } catch (error) {
    return res.status(400).json({
      message: "Error obteniendo favoritas",
      error: error.message
    });
  }
};

const updateFavoriteMovies = async (req, res) => {
  try {
    
    const { id: favMovie_id } = req.body; 
     
  
    const updateUser = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { favoriteMovies: favMovie_id } },
      { returnDocument: 'after' }
    ).populate("favoriteMovies");

    const movieExists = await Movie.findById(favMovie_id);
    if (!movieExists) {
  return res.status(404).json({ message: "La película no existe" });
}

    return res.status(200).json(updateUser.favoriteMovies);

  } catch (error) { 
    return res.status(400).json({
      message: "Error añadiendo favoritas",
      error: error.message
    });
  }
};

const deleteFavoriteMovies = async (req, res) => {
  try {
    const { id: favMovie_id } = req.params; 
    

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { favoriteMovies: favMovie_id } }, 
      { returnDocument: 'after' } 
    ).populate("favoriteMovies");

    return res.status(200).json(updatedUser.favoriteMovies);

  } catch (error) {
    return res.status(400).json({
      message: "Error eliminando película de favoritas",
      error: error.message
    });
  }
};

const changeUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: "No tienes permisos para cambiar roles" });
    }

    const userToUpdate = await User.findById(id);

    if (!userToUpdate) {
      return res.status(404).json("Usuario no encontrado");
    }

    userToUpdate.role = role;

    await userToUpdate.save();

    return res.status(200).json(userToUpdate);

  } catch (error) {
    return res.status(400).json({
      message: "Error cambiando rol",
      error: error.message
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params; 

    const userToDelete = await User.findById(id);
    if (!userToDelete) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }


    if (req.user.role !== 'Admin' && req.user._id.toString() !== id) {
      return res.status(403).json({ message: "No tienes permisos para eliminar este usuario" });
    }

 
    deleteFile(userToDelete.photo);
    
  

    await User.findByIdAndDelete(id);

    return res.status(200).json({ message: "Usuario eliminado correctamente" });

  } catch (error) {
    return res.status(400).json({
      message: "Error eliminando usuario",
      error: error.message
    });
  }
};

module.exports = { registerUser, loginUser, getUsers, updateFavoriteMovies, getFavoriteMovies, deleteFavoriteMovies, changeUserRole, deleteUser}