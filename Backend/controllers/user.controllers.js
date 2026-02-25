import User from "../models/user.model.js";
import { uploadOnCloudinary } from "../config/cloudinary.js";


export const getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
}


export const editProfile = async (req, res) => {
    try {
        const { username, name, email, phone, location, bio } = req.body;

        if (!req.userId) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (req.file) {
            try {
                user.profilePic = await uploadOnCloudinary(req.file.path);
            } catch (uploadError) {
                console.error("Cloudinary upload failed:", uploadError);
                return res.status(500).json({ message: "Image upload failed" });
            }
        }

        if (username) user.username = username;
        if (name) user.name = name;
        if (email) user.email = email;
        if (phone) user.phone = phone;
        if (location) user.location = location;
        if (bio) user.bio = bio;

        await user.save();

        const updatedUser = user.toObject();
        delete updatedUser.password;

        return res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });
    }
    catch (err) {
        console.error("Detailed Edit Profile Error:", err);
        return res.status(500).json({ message: err.message || "Internal Server Error" });
    }
}


export const getOtherUsers = async (req, res) => {
    try {
        const users = await User.find({ 
            _id: { $ne: req.userId } }).select("-password");
        return res.status(200).json({ users });
    } catch (err) {
        return res.status(500).json({ message: "Other Users Fetch Error" });
    }
}
