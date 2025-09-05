require("dotenv").config();
const express = require("express")
const userRoutes = require('./routes/user')
const authRoutes = require('./routes/auth')

const app = express()
const cors = require("cors")
const connection = require('./db')

//database connection
connection()


//middlewares
app.use(express.json())
app.use(cors())

//routes
app.use('/api/users', userRoutes)
app.use('/api/auth', authRoutes)

const PORT = process.env.PORT || 8080
app.listen(PORT, (req, res)=>{
    console.log(`Server is running on port ${PORT}`)
})