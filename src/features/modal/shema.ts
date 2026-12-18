import {z} from "zod";



export const schema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.email('Email is required'),
    password: z.string().min(8, 'Password must be at least 8 characters')
})