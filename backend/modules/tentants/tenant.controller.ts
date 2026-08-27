import { prisma } from "../../infrastructure/database/lib/prisma"
import { type Request,type Response } from "express"

export const createTentant=async (req:Request,res:Response) =>{

    
    
    
    try {
        const tenant=await prisma.tenant.create({
            data:req.body,
            omit:{
                createdAt:true,
                updatedAt:true

            }
        })
        return res.json({
            tenant
        })
    } catch (error) {
        return res.json({
            message:"Error found"
        })
        
        
    }
    
}