import express from "express";
import cors from'cors'
import mongoConnection from "./Db.js";
import Expenseroute from "./routes/Expenseroute.js";
const app= express();

//midleware
app.use(express.json())
app.use(cors())

mongoConnection();

app.get('/test',(req,res)=>{
    res.send("welcome to the fightclub")
})

const port=7000;

app.use('/expense',Expenseroute)

app.listen(port,()=>{
    console.log("backend is running on port"+port)
})