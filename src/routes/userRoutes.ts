import { Router } from "express"

const router = Router();

router.get("/", (req, res)=>{
    res.json({message: "users"}).status(200)
})

router.get("/:id", (req, res)=>{
    res.json({message: "got user"})
})

router.put("/:id", (req, res)=>{
    res.json({message: "got user"})
})

router.delete("/:id", (req, res)=>{
    res.json({message: "Deleted user"})
})

export default router