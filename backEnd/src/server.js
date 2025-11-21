import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors' 

import notesRouter from './router/notesRouter.js';  
import { connectDb } from './config/db.js'; 
import ratelimiter from './middleware/rateLimite.js'; 

dotenv.config();
//console.log(process.env.MONGO_URI)   
const Port = process.env.Port    

const app = express();          

//middleware
app.use(
    cors({
      origin: "http://localhost:5173",
    })
  ); 
app.use(express.json());
app.use(ratelimiter);  


//our customize middleware to describe the method and url
/* app.use((req, res, next) => {
    console.log(`request method is ${req.method} request url is ${req.url}`); 
    next();
}) */ 

app.use("/api/notes", notesRouter );   

connectDb().then(() => {
    app.listen(Port, () => { 
    console.log('server started on port:', Port); 
});  
}); 




//mongodb+srv://ayushjadiyacode_db_user:b7GMyscgrwVLuAuG@cluster0.xo4to3k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0