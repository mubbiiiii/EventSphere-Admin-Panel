const mongoose = require('mongoose');

const BoothSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bookedByUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', default: null },
    status: { type: String, enum: ['available', 'requested', 'approved'], default: 'available' },
    requestedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
})


const HallSchema = new mongoose.Schema({
    name: { type: String, required: true },
    capacity: { type: Number },
    booths: [BoothSchema]
});

const VenueSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: String,
    location: String,
    halls: [HallSchema]
});

module.exports = mongoose.model('Venue', VenueSchema);
