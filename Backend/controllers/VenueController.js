const Venue = require('../models/Venue');

// Create a Venue
exports.createVenue = async (req, res) => {
    try {
        const { name, description, location, halls } = req.body;

        if (!name || !halls) {
            return res.status(400).json({ success: false, message: "Name and halls are required" });
        }

        const newVenue = new Venue({ name, description, location, halls });
        await newVenue.save();

        res.status(201).json({ success: true, message: "Venue created successfully", venue: newVenue });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.getVenues = async (req, res) => {
    try {
        const venues = await Venue.find().populate('halls.booths.bookedByUser', 'fullname email');
        res.json({ success: true, venues });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.getVenueById = async (req, res) => {
    try {
        const venue = await Venue.findById(req.params.id).populate('halls.booths.bookedByUser', 'fullname email');
        if (!venue) return res.status(404).json({ success: false, message: "Venue not found" });
        res.json({ success: true, venue });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.updateVenue = async (req, res) => {
    try {
        const updated = await Venue.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ success: false, message: "Venue not found" });
        res.json({ success: true, message: "Venue updated", venue: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

exports.deleteVenue = async (req, res) => {
    try {
        const deleted = await Venue.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: "Venue not found" });
        res.json({ success: true, message: "Venue deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


exports.requestBooth = async (req, res) => {
    try {
        const { venueId, hallIdx, boothIdx, userId } = req.body;

        const venue = await Venue.findById(venueId);
        if (!venue) return res.status(404).json({ success: false, message: "Venue not found" });

        const booth = venue.halls[hallIdx]?.booths[boothIdx];
        if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

        if (booth.status === 'approved')
            return res.status(400).json({ success: false, message: "Booth already approved for another user" });

        if (!booth.requestedUsers.includes(userId)) {
            booth.requestedUsers.push(userId);
        }

        if (booth.status === 'available') booth.status = 'requested';

        await venue.save();
        res.json({ success: true, message: "Booth requested, waiting for admin approval" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


exports.approveBooth = async (req, res) => {
    try {
        const { venueId, hallIdx, boothIdx, userId, eventId } = req.body;

        const venue = await Venue.findById(venueId);
        if (!venue) return res.status(404).json({ success: false, message: "Venue not found" });

        const booth = venue.halls[hallIdx]?.booths[boothIdx];
        if (!booth) return res.status(404).json({ success: false, message: "Booth not found" });

        if (booth.status !== "requested")
            return res.status(400).json({ success: false, message: "No pending request" });

        booth.status = "approved";
        booth.bookedByUser = userId;
        booth.eventId = eventId;
        booth.requestedUsers = [];

        await venue.save();
        res.json({ success: true, message: "Booth approved successfully" });

    } catch {
        res.status(500).json({ success: false, message: "Server error" });
    }
}