import type { Request, Response } from "express";
import bcrypt from 'bcrypt'
import {db} from '../db/connection.ts'
import {users, type NewUser} from "../db/schema.ts"
import {generateToken} from "../utils/jwt.ts"
import { comparePassword, hashPassword } from "../utils/password.ts";
import { eq } from "drizzle-orm";

export const register = async (req: Request<any, any, NewUser>, res: Response) => {
    try{
        const {username, email, password, firstName, lastName} = req.body
        const hashedPassword = await hashPassword(password)
        const [user] = await db.insert(users).values({
            email: email,
            username: username,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName
            //Or we could've used ...req.body, password: hashpassword(req.body.password)
        }).returning({
            id: users.id,
            email: users.email,
            username: users.username,
            firstName : users.firstName,
            lastName: users.lastName,
            createdAt : users.createdAt
        })

        const token = await generateToken({
            id: user.id,
            email: user.email,
            username: user.username
        })

        return res.status(201).json({
            message:"User created",
            user,
            token
        })

    }catch(e){
        console.error(`Registration error`, e)
        res.status(500).json({
            error: "failed to create user"
        })
    }
}

export const login = async (req: Request, res: Response) => {
    try{
        const {email, password} = req.body
        const [user] = await db.select().from(users).where(eq(users.email, email))

        if(!user){
            return res.status(401).json({
                error: "Invalid credential"
            })
        }

        const isValidPassword = await comparePassword(password, user.password)

        if(!isValidPassword){
            return res.status(401).json({
                error: "Invalid credential"
            })
        }

        const token = await generateToken({
            id: user.id,
            email: user.email,
            username: user.username
        })

        return res.json({
            message: "Login successfull",
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                firstName : user.firstName,
                lastName: user.lastName,
                createdAt : user.createdAt
            },
            token
        })
    }catch(e){
        console.error("Loging error", e)
        res.status(500).json({
            error:"Failed to login"
        })
    }
}
