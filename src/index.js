
import { app } from "./app.js";
import dotenv from "dotenv";
import { connectDB, disconnectDB } from "./utilies/db.js";
import { createServer } from "http";
import { Server } from "socket.io";

dotenv.config({ path: "./.env" });

const httpServer = createServer(app);

// Setup Socket.IO
const io = new Server(httpServer, {
    cors: {
        origin: process.env.CORS, // frontend URL
        methods: ["GET", "POST"],
        credentials: true,
    },
});

app.set("io", io);

// Socket.IO connection
io.on("connection", (socket) => {
    console.log("🔗 Client connected:", socket.id);

    // Join poll room
    socket.on("joinPoll", (pollId) => {
        socket.join(`poll_${pollId}`);
        console.log(`Socket ${socket.id} joined poll_${pollId}`);
    });

    // Leave poll room
    socket.on("leavePoll", (pollId) => {
        socket.leave(`poll_${pollId}`);
        console.log(`Socket ${socket.id} left poll_${pollId}`);
    });

    socket.on("disconnect", () => {
        console.log("❌ Client disconnected:", socket.id);
    });
});

// Start server
const PORT = process.env.PORT || 8000;
httpServer.listen(PORT, async () => {
    try {
        await connectDB();
        console.log(`🚀 Server running on ${PORT}`);
    } catch (error) {
        await disconnectDB();
        console.error("❌ Server disconnected due to DB error:", error);
    }
});
