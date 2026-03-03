const { findById } = require("../api/models/movie");
const { verifyJWT } = require("../utils/jwt");



const isAuth = async (req, res, next) => {
    try {
       const [, token] = req.headers.authorization.split(" ");

       //console.log (token);
       const {id} = verifyJWT(token)

       const user = await findById(id);
       user.password = null;
       req.user = user;

       next ();

    } catch (error) {
        return res.status(401).json("No estas autorizado")
    }
}

module.exports = { isAuth }