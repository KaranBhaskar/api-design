import type {Request, Response, NextFunction} from "express"
import {ZodType, ZodError} from "zod"

export const validateBody = (schema: ZodType) =>{
    return (req: Request, res: Response, next: NextFunction)=>{
        try{
            const validatedData = schema.parse(req.body);
            req.body = validatedData
            next()
        }catch(e){
            if (e instanceof ZodError){
                return res.status(400).json({
                    error: "Validation Failed",
                    details: e.issues.map(err=>{
                        return {"field": err.path.join("."),
                        "message": err.message}
                    })
                })
            }
            next(e)
        }
    }
}
export default validateBody