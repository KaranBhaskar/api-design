import {Router} from "express"

const router = Router()

router.get("/", (req, res)=>{
    res.json({message:"habits"}).status(201)
} )

router.get("/:id", (req, res)=>{
    res.json({message:"got one habits"}).status(201)
})

router.post("/", (req, res)=>{
    res.json({message:"Created a habit"}).status(201)
})

router.delete("/:id", (req, res)=>{
    res.json({message:"Deleted habit"})

})

export default router;