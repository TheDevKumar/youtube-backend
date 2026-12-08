import dotenv from 'dotenv'
import dns from 'dns'
import express from 'express'
import connectDB from './db/db.js'

dotenv.config({
    path: "./env" 
})

dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
])






connectDB()