const express = require('express');
const app = express()
const connectdb = require('./config/db')
const countryRoute = require('./routes/countryRoute')
const authRoute = require('./routes/authRoute');
app.use(express.json())

connectdb()

app.use("/api", countryRoute)
app.use("/api", authRoute)

app.get("/",(req,res)=>{
   res.send("server is working ")
})

app.listen(3000,()=>{
    console.log("server .started")
})