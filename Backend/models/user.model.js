import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
        },
        location: {
            type: String,
        },
        bio: {
            type: String,
        },
        profilePic: {
            type: String,
            default: "",
        },
    },
    { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
