import {email, z} from 'zod';

export const signUpSchema = z.object({
    username: z.string({
        required_error: "Username is required",
        invalid_type_error: "Username must be a text"
    })
    .min(2, "Username must be atleast 2 characters long!")
    .max(50, "Username is too long"),

    email: z.string({
        required_error: "email is required",
        invalid_type_error: "email must be a text"
    })
    .email("Invalid email format"),

    password: z.string({
        required_error: "password is required",
        invalid_type_error: "password must be a text"
    })
    .min(8, "Password must be atleast 8 characters long")
    .regex(/[a-zA-Z]/, "Password must contain atleast one letter")
    .regex(/[0-9]/, "Password must contain a number ")
})

export const loginSchema = z.object({
    email: z.string()
    .email("Invalid email format"),

    password: z.string()
    .min(1, "Password is required")
})