const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    contact: { type: String, required: true, unique: true },
    website: { type: String, required: true },
    profileImage: { type: String },
    status: { type: String, required: true },
    role: { type: String, required: true },
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', UserSchema);
