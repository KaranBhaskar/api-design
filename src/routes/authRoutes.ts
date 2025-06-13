import {Router} from "express"
import { z} from "zod"
import { login, register } from "../controller/authController.ts"
import validateBody from "../middleware/validation.ts"
import { insertUserSchema } from "../db/schema.ts"

const router = Router()

const loginSchema = z.object({
    email: z.email(),
    password: z.string()
})

router.post("/register", validateBody(insertUserSchema), register)

router.post("/login", validateBody(loginSchema), login)

export default router