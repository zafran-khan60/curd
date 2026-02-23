import express from 'express'
const app = express()
import cors from 'cors'
import env from 'dotenv'
import dbConnection from './config/db.js'



env.config()
dbConnection()
app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
 

import authRoutes from './routes/auth.routes.js'
app.use('/', authRoutes)



app.get('/me', (req, res) => {
    res.send('welcome to backend')
})
 

app.listen(3000, () => {
    console.log('backend is runing in port : 3000')
})