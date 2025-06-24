import type { Response } from "express";
import type {AuthenticatedRequest} from "../middleware/auth.ts";
import {db} from '../db/connection.ts'
import {habits, entries, habitTags, tags} from "../db/schema.ts"
import {eq, and, desc, inArray} from "drizzle-orm"; 

export const createHabit = async (req: AuthenticatedRequest, res: Response) => {
    try{
        const {name, description, tagIds, frequency, targetCount} = req.body

        const result = await db.transaction(async (tx) => {
            const [newHabit] = await tx.insert(habits).values({
                userId: req.user.id,
                name,
                description,
                frequency,
                targetCount
            }).returning();
            if(tagIds && tagIds.length > 0){
                const habitTagValues = tagIds.maps((tagID)=>{
                     habitID: newHabit.id,
                     tagID
                })

                await tx.insert(habitTags).values(habitTagValues)
                return newHabit
            }
        })

        res.status(201).json({
            message: "habit created",
            habit: result
        })
    }catch(e){
        console.error("Error creating habit", e)
        res.status(500).json({error: "Failed to create habit"})
    }
}