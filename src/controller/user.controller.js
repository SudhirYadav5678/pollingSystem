import prisma from "../utilies/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // validate input
        if (![email, name, password].every(field => field && field.trim() !== "")) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // check if user already exists
        const existedUser = await prisma.User.findUnique({
            where: { email },
        });

        if (existedUser) {
            return res.status(409).json({ message: "User with email already exists" });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        // create new user
        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash: passwordHash,
            },
        });

        return res.status(201).json({ message: "User registered successfully", user });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

const logInUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user by email
        const user = await prisma.User.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User does not exist"
            });
        }

        // Compare passwords
        const correctPassword = await bcrypt.compare(password, user.passwordHash);
        if (!correctPassword) {
            return res.status(401).json({
                success: false,
                message: "Password is incorrect"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.SECRET_KEY,
            { expiresIn: "3d" }
        );
        console.log("token ", token);

        // Store refresh token 
        await prisma.user.update({
            where: { email },
            data: { refreshToken: token }
        });

        // Cookie options
        const options = {
            httpOnly: true,
            secure: true
        };

        return res
            .status(200)
            .cookie("token", token, options)
            .json({
                success: true,
                message: "User logged in successfully",
                user
            });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "User login failed"
        });
    }
};

export { registerUser, logInUser };
