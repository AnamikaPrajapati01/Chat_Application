import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";
import { uploadOnCloudinary } from "../config/cloudinary.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

// Send a new message
export const sendMessages = async (req, res) => {
  try {
    const senderId = req.userId;
    const receiverId = req.params.receiver;
    const message = req.body.content;

    let imageUrl = "";
    if (req.file) {
      imageUrl = await uploadOnCloudinary(req.file.path);
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverId],
        messages: [],
      });
    }

    const newMessage = await Message.create({
      sender: senderId,
      receiver: receiverId,
      content: message || "",
      image: imageUrl || "",
    });

    conversation.messages.push(newMessage._id);
    await conversation.save();

    // SOCKET IO REALTIME LOGIC
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      // io.to(<socket_id>).emit() used to send events to specific client
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    return res.status(201).json(newMessage);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Failed to send message" });
  }
};

// Get all messages for a conversation
export const getMessages = async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      participants: { $all: [req.userId, req.params.receiver] },
    }).populate("messages");

    if (!conversation) {
      return res.status(200).json([]);
    }

    return res.status(200).json(conversation.messages);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Failed to fetch messages" });
  }
};