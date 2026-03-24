

const isAdmin = (req, res, next) => {
  try {

    if (!req.user) {
      return res.status(401).json("No estás autenticado");
    }

    if (req.user.role !== "Admin") {
      return res.status(403).json("No tienes permisos de administrador");
    }

    next();


  } catch (error) {
    return res.status(500).json({
      message: "Error comprobando permisos",
      error: error.message,
    });
  }
};

module.exports = { isAdmin };