# Movies API REST - Proyecto Backend

API REST esta creada para gestionar usuarios con sus peliculas favoritas, a tráves de  autenticación JWT, los roles de usuario/admin y upload de imágenes a Cloudinary.

---

## Usamos...

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Cloudinary
- Multer (para subir imágenes)
- Bcrypt (para hashear contraseñas)
- JSON Web Token (JWT)

---

## Modelos

### Usuario (`User`)

Campos principales:

| Campo          | Tipo     | Notas |
|----------------|---------|------|
| username       | String  | obligatorio |
| email          | String  | obligatorio, único |
| password       | String  | obligatorio, hash con bcrypt |
| role           | String  | "user" por defecto, "admin" solo asignable por otro admin |
| image          | String  | URL de la imagen subida a Cloudinary |
| favoriteMovies | Array   | Array de ObjectId referenciando `Movie` |

### Película (`Movie`)

Campos principales:

| Campo      | Tipo      | Notas |
|------------|----------|------|
| title      | String   | obligatorio |
| duration   | Number   | obligatorio |
| categories | Array    | valores: ["terror", "comedia", "misterio"] |
| imagen     | String   | URL de la imagen subida a Cloudinary |

---

## ¿Cómo funciona mi app?

### Usuarios

- Registro de usuario con rol `"user"` y subida de foto de perfil.  
- Login con JWT.  
- Un usuario puede eliminar su propia cuenta.  
- Solo un admin puede:
  - Cambiar el rol de otros usuarios.
  - Eliminar cualquier usuario.
- Los usuarios normales **no pueden cambiar su rol ni eliminar otros usuarios**.  

### Películas

- Crear, actualizar, eliminar y obtener películas.  
- Subida de imagen a Cloudinary.  
- Solo admins pueden crear, actualizar o eliminar películas.

### Favoritos

- Los usuarios pueden añadir o eliminar películas de sus favoritas.  
- Se evita duplicados en el array `favoriteMovies`.  

---

##  Autenticación

- Se usa **JWT**.  
- Cuando un usuario se registra o hace login, recibe un token.

- Para acceder a rutas protegidas hay que enviar el token en los headers:

- El token se genera al **registrar** o al **loguearse**.  Si no se envía o es incorrecto → "No estás autorizado"

---

##  Cloudinary

- Las imágenes de usuarios y películas se suben a **Cloudinary** mediante `multer` + `CloudinaryStorage`.  
- Al eliminar un usuario o una película, la imagen se elimina de Cloudinary automáticamente.

---

##  Semilla de datos

- Se incluye un archivo `seed.js` que permite subir datos iniciales a la colección de películas.  

---

##  Rutas principales

### Users

| Método | Ruta                    | Descripción |
|--------|------------------------|-------------|
| POST   | /users/register        | Registrar usuario |
| POST   | /users/login           | Login usuario |
| GET    | /users/:id             | Obtener usuario (protegido) |
| DELETE | /users/:id             | Eliminar usuario (admin o propio) |
| PUT    | /users/:id/role        | Cambiar rol (solo admin) |
| GET    | /users/favorites       | Obtener favoritas del usuario (protegido) |
| POST   | /users/favorites       | Añadir película a favoritas |
| DELETE | /users/favorites/:id   | Eliminar película de favoritas |

### Movies

| Método | Ruta        | Descripción |
|--------|------------|-------------|
| GET    | /movies    | Listar todas las películas |
| POST   | /movies    | Crear película (admin) |
| PUT    | /movies/:id| Actualizar película (admin) |
| DELETE | /movies/:id| Eliminar película (admin) |

---
