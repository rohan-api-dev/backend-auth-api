const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async(data) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await User.create({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        age: data.age
    });

    return user;
};

const loginUser = async(email, password) => {
    const user = await User.findOne({email});

    if(!user){
        throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      {id: user._id},
      "mysecretkey",
      {expiresIn: "1h"}
    );

    return { user, token};
};

module.exports = {
    registerUser,
    loginUser
};