require('dotenv').config();
const express = require("express");
const { connectDB } = require('./src/config/bd');
const moviesRoutes = require('./src/api/routes/movie');
const userRoutes = require('./src/api/routes/user');
const { connectCloudinary } = require('./src/config/cloudinary');




const app = express();

connectDB();
connectCloudinary();

//linea para configurar que mi servidor sea capaz de recoger en formato JSON
app.use(express.json());

app.use("/api/v1/movies", moviesRoutes);

app.use('/api/v1/user', userRoutes)


// todas las rutas que no tengan respuesta entrarán por aquí
app.use("/saludar", (req, res, next) => {
     return res.status(200).send("<h1>HOLA MUNDO</h1>")
 })

//para cualquier otra ruta
app.use((req, res, next) => {
     return res.status(404).json("Route not found");
  })

app.listen(3000, () => {
    console.log("http://localhost:3000");
})

