import prisma from "../utilies/db.js";

const createPoll = async function (req, res) {
    try {
        const userId = req.user.id;
        console.log(userId);

        const { question, isPublished, options } = req.body;

        if (!question || !options || options.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Poll must have a question and at least 2 options.",
            });
        }

        // Create poll with options in one query
        const poll = await prisma.poll.create({
            data: {
                question,
                isPublished: isPublished ?? false,
                creator: { connect: { id: userId } },
                options: {
                    create: options.map((text) => ({ text })),
                },
            },
            include: {
                options: true,
            },
        });

        return res.status(201).json({
            success: true,
            message: "Poll created successfully",
            poll,
        });
    } catch (error) {
        console.error("Error creating poll:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export { createPoll };
