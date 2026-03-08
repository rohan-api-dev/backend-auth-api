//const userService = require("../services/user.service");     
//     const ApiResponse = require("../utils/ApiResponse");
// const asyncHandler = require("../utils/asyncHandler");

// exports.testUser = asyncHandler(async (req, res, next) => {

//   res
//     .status(200)
//     .json(new ApiResponse(200, { name: "John" }, "User fetched successfully"));

// });

const userService = require("../services/user.service");

// const createUser = async (req, res) => {
//   try{
//     const user = await userService.createUser(req.body);

//     res.json({
//       success: true,
//       data: user
//     });
//   } catch (error) {
//     res.json({
//       success: false,
//       message: error.message
//     });
//   }
// };

// module.exports = {
//   createUser
// };

const getAllUsers = async (req, res) => {
  try{
    const users = await userService.getAllUsers();

    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getUserById = async (req, res) => {
  try{
    const user = await userService.getUserById(req.params.id);

    res.status(200).json({
      syccess: true,
      message: "User fetched successfully",
      data: user
    });
  }catch (error){
    res.status(500).json({
      success: true,
      message: error.message
    });
  }
};

const updateUser = async (req, res) => {
  try{
    const user = await userService.updateUser(
     req.params.id,
     req.body 
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    });
  } catch(error){
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const deleteUser = async (req, res) => {
  try{
    const user = await userService.deleteUser(req.params.id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: user
    });
  } catch (error){
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};