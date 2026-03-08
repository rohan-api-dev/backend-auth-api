//exports.testUserService = async () => {
   // return {message: "User service working properly"}
//};

// const ApiError = require("../utils/ApiError");

// exports.testUserService = async () => {
//   throw new ApiError( 404, "User not found");
// };

const User = require("../models/user.model");

// const createUser = async (data) => {
  // const user = await User.create(data);
  // return user;
// };

// module.exports = {
//   createUser
// };

const getAllUsers = async () => {
  const users = await User.find();
  return users;
};
const getUserById = async (id) => {
    const user = await User.findById(id);
    return user;
};

const updateUser = async (id, userData) => {
  const updatedUser = await User.findByIdAndUpdate(
    id,
    userData,
    {new: true}
  );
  return updatedUser;
}

const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  return user;
}
module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};