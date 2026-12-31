
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {

    try {

        const authorization = req.headers.authorization;

        // Check Authorization header
        if (!authorization || !authorization.startsWith("Bearer ")) {

            return res.status(401).json({
                success: false,
                message: "Not authorized, no token provided"
            });
        }

        // Extract token
        const token = authorization.split(" ")[1];

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Not authorized, no token provided"
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        // Fetch authenticated user from database
        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {

            return res.status(401).json({
                success: false,
                message: "User no longer exists"
            });
        }

        // Attach authenticated user to request
        req.user = user;

        next();

    } catch (error) {

        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError" ||
            error.name === "CastError"
        ) {

            return res.status(401).json({
                success: false,
                message: "Not authorized, token invalid or expired"
            });
        }

        console.error("Authentication error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export default protect;
