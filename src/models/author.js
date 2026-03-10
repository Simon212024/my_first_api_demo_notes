import mongoose from "mongoose";
import { lowercase, minLength } from "zod";
import bcrypt from "bcryptjs";

const AuthorSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please put the username"]

    },
    email:{
        type: String,
        required: [true, "Please provide the email"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Please provide the password"],
        minLength: 8,
        select: false
    }
},{timestamps: true});

AuthorSchema.pre("save", async function (next) {
    if(!this.isModified('password')) return //next()
        const hashedPassword = await bcrypt.hash(this.password, 12);
    this.password = hashedPassword;
    //next();
    
})

AuthorSchema.methods.comparePassword = async function 
( userPassword){
    return await bcrypt.compare(userPassword,this.password);

} 
    


const Author = mongoose.model("Author",AuthorSchema);

export default Author;
