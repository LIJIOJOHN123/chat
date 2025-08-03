import express from "express";
import env from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import cookieParser from "cookie-parser";
import compression from "compression";
import fileupload from "express-fileupload";
import cors from "cors";
import logger from "./configs/logger.js";
import createHttpError from "http-errors";
import router from "./routes/index.js"
import mongoose from "mongoose";


// Load environment variables
env.config();

const app = express();

// Logging in development
if (process.env.NODE_ENV !== "PRODUCTION") {
    app.use(morgan("dev"));
}
app.use(helmet());
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:3000" }));

app.use(cookieParser());
app.use(compression());
app.use("/api/v1",router)
app.use(fileupload({ useTempFiles: true }));
// app.use(mongoSanitize());
// Test routes
mongoose.connect(process.env.DB,{
    useNewUrlParser:true,
    useUnifiedTopology:true
}).then(()=>{
    console.log("mongodb connected successfully")
}).catch(error=>{
    console.log(error)
})
app.get("/status", (req, res) => {
    res.send("Hello I am Lijo and a healthy person");
});
app.get("/health", (req, res) => {
    res.send("Hello I am Lijo and a healthy person");
});
app.post("/test", async (req, res, next) => {
    next(createHttpError.BadRequest("This route has an error"));
});


// 404 handler
app.use((req, res, next) => {
    next(createHttpError.NotFound("This route does not exist"));
});

// Central error handler
app.use((error, req, res, next) => {
    res.status(error.status || 500).send({
        error: {
            status: error.status || 500,
            message: error.message,
        },
    });
});

// Server setup
const PORT = process.env.PORT || 5000;
let server = app.listen(PORT, () => {
    logger.info(`Server is running on ${PORT}`);
    console.log(`Process ID - ${process.pid}`);
});

// Graceful shutdown
const exitServer = () => {
    if (server) {
        logger.info("Server closed");
        process.exit(1);
    } else {
        process.exit(1);
    }
};

// Error listeners
process.on("uncaughtException", (err) => {
    logger.error("Uncaught Exception:", err);
    exitServer();
});

process.on("unhandledRejection", (reason) => {
    logger.error("Unhandled Rejection:", reason);
    exitServer();
});
