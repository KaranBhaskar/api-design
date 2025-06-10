import express from 'express'
import morgan from "morgan"
import helmet from "helmet"
import cors from 'cors'
import authRoutes from "./routes/authRoutes.ts"
import userRoutes from "./routes/userRoutes.ts"
import habitRoutes from "./routes/habitRoutes.ts"
import { isTest } from '../env.ts'
import { authenticateToken } from './middleware/auth.ts'

const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(morgan('dev', ()=>{
    skip: () => isTest()
}))

app.get('/health', (req, res)=>{
    //req == information about the request they made, 
    // including the client side things
    res.send("<button>Click me</button>").status(200)
})

app.use("/api/auth", authRoutes)
app.use("/api/users", authenticateToken , userRoutes)
app.use("/api/habits", habitRoutes)



export {app}

export default app