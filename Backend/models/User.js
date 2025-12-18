const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    contact: { type: String, required: true, unique: true },
    website: { type: String },
    status: { type: String, default: "pending" },
    role: { type: String, required: true },
    profileImage: { type: String, default: "default-user.png" },
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
