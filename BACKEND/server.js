import express  from "express"
import dotenv from "dotenv"

dotenv.config({quiet :true})

import cors from "cors"
import cookieParser from "cookie-parser";
import {connectionDB} from "./utils/dbConnection.js"
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import notesRouter from "./routes/generate.route.js";
import pdfRouter from "./routes/pdf.route.js";
import creditRouter from "./routes/credits.route.js";
import { stripeWebHook } from "./controller/credits.controller.js";

const app = express();
connectionDB();

app.post('/api/credits/webhook',
    express.raw({type : "application/json"}),
    stripeWebHook
)

app.use(cors({
    origin : process.env.CLIENT_URL,
    credentials : true
}))



app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.send("AI Exam Notes Server is Running");
})

const PORT = process.env.PORT;

app.use('/api/auth', authRouter)
app.use('/api/user',userRouter)
app.use('/api/notes',notesRouter)
app.use('/api/pdf',pdfRouter)
app.use('/api/credit',creditRouter);

app.listen(PORT,()=>{
    console.log("AI Exam Notes Server is Running");
})