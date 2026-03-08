const authService = require("../services/auth.service");

const register = async(req, res, next) => {
    try{
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
 
const login = async(req, res, next) => {
    try{
        const result = await authService.loginUser(
            req.body.email,
            req.body.password
        );

        res.status(200).json({
            success: true,
            token: result.token
        });
    } catch(error) {
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    register,
    login
};