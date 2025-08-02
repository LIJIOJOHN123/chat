import express from "express"
import env from "dotenv"
import morgan from "morgan"
import helmet from "helmet"
import ExpressMongoSanitize from "express-mongo-sanitize"
import cookieParser from "cookie-parser"
import compression from "compression"
import fileupload from "express-fileupload"
import cors from "cors"
//dot config
env.config()
const app = express()
if(process.env.NODE_ENV!=="PRODUCTION"){
    app.use(morgan())
}
app.use(helmet())
app.use(express.json())

app.use(cors({
    origin:"http://localhost:3000"
}))
app.use(ExpressMongoSanitize())
app.use(cookieParser())
app.use(compression())
app.use(fileupload({useTempFiles:true}))

app.get("/health",(req,res)=>{
    res.send("Hellow I am Lijo and healthy person")
})


const PORT = process.env.PORT|5000;

app.listen(PORT, ()=>{
    console.log(`I am listening ${PORT} `)
})