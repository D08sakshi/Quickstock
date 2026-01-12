const User = require("../models/User");

// REGISTER USER
exports.registerUser = async (req, res) => {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
        return res.json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
        return res.json({ message: "User already exists" });
    }

    const newUser = new User({ username, password, role });
    await newUser.save();

    res.json({ message: "Registration successful" });
};

// LOGIN USER
exports.loginUser = async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
        return res.json({ message: "User not found. Please register." });
    }

    if (user.password !== password) {
        return res.json({ message: "Incorrect password" });
    }

    res.json({
        success: true,
        message: "Login successful",
        role: user.role
    });
};
