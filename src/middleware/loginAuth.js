import jwt from "jsonwebtoken";
import prisma from "../utilies/db.js";
import dotenv from "dotenv";

dotenv.config({
    path: "./.env"
})
export const auth = async (req, res, next) => {
    try {
        // Get token from cookies or header
        const token =
            req.cookies?.token ||
            req.header("Authorization")?.replace("Bearer ", "");


        console.log("Using token:", token);

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No login token provided"
            });
        }



        // Verify token
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: "Invalid login token"
            });
        }

        // Fetch user (exclude password and refreshToken)
        const user = await prisma.User.findUnique({
            where: { id: decoded.id },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error(error);
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }
};
