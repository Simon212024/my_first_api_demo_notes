import jwt from 'jsonwebtoken'
import { email } from 'zod'
import Author from '../models/author.js'
class AuthService {
    generateToken = (id) =>{
        return jwt.sign(
            {id},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN}


        )
    }
    registerUser = async(data) =>{
        const existingUser = await Author.findOne({email: data.email})
        if(existingUser) throw new Error("Email already taken", 409

        )
        const newUser = await Author.create(data)
        return newUser;
    }

        

loginUser = async (email, rawPassword) => {
  const user = await Author.findOne({ email }).select("+password");
  

  // 1️⃣ If user does not exist
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // 2️⃣ Compare password properly
  const isValidUser = await user.comparePassword(rawPassword);

  if (!isValidUser) {
    throw new AppError("Invalid email or password", 401);
  }

  // 3️⃣ Generate token
  const token = this.generateToken(user._id);

  return token;
};
    }


export default new AuthService();