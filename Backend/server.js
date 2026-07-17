import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connection from './connection.js'
import router from './router.js'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())
app.use('/api',router)

app.listen(process.env.PORT || 1000, ()=>{
    console.log("server running");
})
connection()
