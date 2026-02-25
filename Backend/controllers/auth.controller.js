import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";



export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const checkUserbyUsername = await User.findOne({ username: username.toLowerCase().trim() });
        if (checkUserbyUsername) {
            return res.status(400).json({ message: "Username already exists" });
        }
        const checkUserbyEmail = await User.findOne({ email: email.toLowerCase().trim() });
        if (checkUserbyEmail) {
            return res.status(400).json({ message: "Email already exists" });
        }
        if (!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username, email, password: hashedPassword
        })

        const token = genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            sameSite: "None",
            secure: true,
        })
        return res.status(201).json({ message: "User created successfully", user: { _id: user._id, username: user.username, email: user.email } });

    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}



export const login = async (req, res) => {
    const { email, password } = req.body;
    console.log("Login attempt for email:", email);
    try {
        if (!email || !password) {
            console.log("Login failed: Missing email or password");
            return res.status(400).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            console.log("Login failed: User not found for email:", email);
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("Login failed: Password mismatch for email:", email);
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = genToken(user._id);
        if (!token) {
            console.log("Login failed: Token generation failed");
            return res.status(500).json({ message: "Internal Server Error" });
        }

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            sameSite: "None",
            secure: true,
        });

        console.log("Login successful for email:", email);
        return res.status(200).json({
            message: "Login successful",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                profilePic: user.profilePic
            },
            token
        });

    } catch (err) {
        console.error("Login Error:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
}



export const logout = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            sameSite: "None",
            secure: false,
        });
        return res.status(200).json({ message: "Logout successful" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}

