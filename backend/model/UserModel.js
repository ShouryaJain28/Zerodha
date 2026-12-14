const { model, Schema } = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const UserSchema = new Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  mobile: { type: String, required: true, match: /^\d{10}$/ },
});

UserSchema.plugin(passportLocalMongoose, {
  usernameField: "email",
  usernameLowerCase: true,
  usernameCaseInsensitive: true,
  passwordValidator: (password, callback) => {
    if (password.length < 8 || password.length > 128) {
      return callback(new Error("Password must be between 8 and 128 characters"));
    }
    return callback(null);
  },
});

const UserModel = model("user", UserSchema);

module.exports = { UserModel };
