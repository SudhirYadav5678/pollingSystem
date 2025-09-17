import express from "express";
import cors from "cors"
import dotenv from "dotenv";
import cookieparser from "cookie-parser"

dotenv.config({
    path: "./.env"
})


const app = express()

app.use(cors({
    origin: process.env.CORS,
    credentials: true
}))
app.use(express.json({ limit: "5000kb" }))
app.use(express.urlencoded({ extended: true }))
app.use(cookieparser())
app.use(express.static("public"))

import userRoutes from './routes/user.route.js';
import pollRoutes from "./routes/poll.route.js";
import voteRoutes from "./routes/vote.route.js"
app.use("/health", (req, res) => {
    res.send({ "hello": "Ok" });
})
app.use("/api/v1/users", userRoutes)
app.use("/api/v1/poll", pollRoutes)
app.use("/api/v1/voting", voteRoutes)

export { app }