import AuthService from "./auth_service.js";
import catchAsync from "../utils/catchAsync.js"
import { email } from "zod";

class AuthController {
    signup = catchAsync(async(req , res, next)=>{
        const result = await AuthService.registerUser(req.body)
        res.status(201).json({
            status: "Success",
            data : result
        })
    })

    login = catchAsync(async(req , res, next)=>{
        const { email, password } = req.body;
        const result = await AuthService.loginUser(email, password)
        res.status(200).json({
            status: "Success",
            token : result
        })
    })
}

export default new AuthController();
