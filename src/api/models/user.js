
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema(
  {
    username: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true },
    password: {
      type: String,
      trim: true,
      required: true,   
      minlength: [8, 'Contraseña con 8 caracteres como mínimo'],
    },
    photo: { type: String },
    role: {
      type: String,
      enum: ["user", "Admin"],
      default: "user"
    },
    favoriteMovies: [{type: mongoose.Schema.Types.ObjectId, ref: "movies", default: []}]
  },
  {
    timestamps: true,
  }
)

 userSchema.pre('save', function (next) {
     this.password = bcrypt.hashSync(this.password, 10)
     
})

const User = mongoose.model('users', userSchema, 'users');
module.exports = User