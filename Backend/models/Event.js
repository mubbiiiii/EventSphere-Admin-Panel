const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    category: { type: String, required: true },
    venue: { type: mongoose.Schema.Types.ObjectId, ref: "Venue", required: true },
    attendees: { type: Number, required: true },
    image: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
