import { clerkMiddleware } from "@clerk/express";
import express from "express";
import { router as tenantRoute } from "./modules/tentants/tenant.routes";


const app=express()

app.use(express.json())
// app.use(clerkMiddleware())




app.use('/api/tenant',tenantRoute)


app.listen(5000,()=>{
    console.log("Server is running 5000");
    
})