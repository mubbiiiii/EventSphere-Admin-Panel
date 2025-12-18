const mongoose = require("mongoose")

const ApprovalRequestSchema = new mongoose.Schema({
    userId: String,
    email: String,
    role: String,
    status: { type: String, default: "pending" },
    requestedAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model("ApprovalRequest", ApprovalRequestSchema)
