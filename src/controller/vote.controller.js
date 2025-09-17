import prisma from "../utilies/db.js";

// Voting endpoint
const voting = async function (req, res) {
    try {
        const userId = req.user.id;
        const { pollId, pollOptionId } = req.body;

        const pollIdInt = parseInt(pollId, 10);
        const pollOptionIdInt = parseInt(pollOptionId, 10);

        if (isNaN(pollIdInt) || isNaN(pollOptionIdInt)) {
            return res.status(400).json({
                success: false,
                message: "pollId and pollOptionId must be integers",
            });
        }

        // Check if user already voted
        const existingVote = await prisma.vote.findUnique({
            where: { userId_pollId: { userId, pollId: pollIdInt } },
        });

        if (existingVote) {
            return res.status(400).json({
                success: false,
                message: "You have already voted on this poll",
            });
        }

        // Create vote
        const vote = await prisma.vote.create({
            data: { userId, pollId: pollIdInt, pollOptionId: pollOptionIdInt },
        });

        // Get Socket.IO instance
        const io = req.app.get("io");

        // Get live vote counts per option with text
        const results = await prisma.vote.groupBy({
            by: ["pollOptionId"],
            where: { pollId: pollIdInt },
            _count: { pollOptionId: true },
        });

        const resultsWithText = await Promise.all(
            results.map(async r => {
                const option = await prisma.pollOption.findUnique({ where: { id: r.pollOptionId } });
                return {
                    pollOptionId: r.pollOptionId,
                    text: option.text,
                    votes: r._count.pollOptionId
                };
            })
        );

        // Emit to all clients in this poll room
        io.to(`poll_${pollIdInt}`).emit("voteUpdated", {
            pollId: pollIdInt,
            results: resultsWithText
        });

        return res.status(201).json({
            success: true,
            message: "Vote recorded successfully",
            vote,
        });

    } catch (error) {
        console.error("Error creating vote:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// Get vote results endpoint
const getVoteResults = async function (req, res) {
    try {
        const pollIdInt = parseInt(req.params.pollId, 10);
        if (isNaN(pollIdInt)) {
            return res.status(400).json({ success: false, message: "Invalid pollId" });
        }

        const results = await prisma.vote.groupBy({
            by: ["pollOptionId"],
            where: { pollId: pollIdInt },
            _count: { pollOptionId: true },
        });

        const resultsWithText = await Promise.all(
            results.map(async r => {
                const option = await prisma.pollOption.findUnique({ where: { id: r.pollOptionId } });
                return {
                    pollOptionId: r.pollOptionId,
                    text: option.text,
                    votes: r._count.pollOptionId
                };
            })
        );

        return res.status(200).json({
            success: true,
            pollId: pollIdInt,
            results: resultsWithText
        });

    } catch (error) {
        console.error("Error fetching vote results:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export { voting, getVoteResults };
