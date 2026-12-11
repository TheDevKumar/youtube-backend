import dotenv from 'dotenv'
import dns from 'dns'
import express from 'express'
import connectDB from './db/db.js'
import { app } from './app.js'
                          


dotenv.config({
    path: "./env" 
})

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
])

connectDB()
.then(()=>{
    app.on("error" , (error)=>{
        console.log("ERR" , error);
        throw error
    })
   app.listen(process.env.PORT || 8000 , () => {
    console.log(`Server is running at port : ${process.env.PORT}`)
   })
})
.catch((err) => {
    console.log("MongoDB connection Failed !!!! " , err)
})