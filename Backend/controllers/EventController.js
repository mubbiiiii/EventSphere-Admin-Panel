const Event = require("../models/Event");
const path = require("path");
const fs = require("fs");

exports.createEvent = async (req, res) => {
    try {
        const { title, description, startDate, endDate, category, venue, attendees } = req.body;

        if (!title || !description || !startDate || !endDate || !category || !venue) {
            return res.status(400).json({ success: false, message: "Please fill all required fields." });
        }

        const newEvent = new Event({
            title,
            description,
            startDate,
            endDate,
            category,
            venue,
            attendees,
            image: req.file ? req.file.filename : "",
        });

        await newEvent.save();

        res.status(201).json({ success: true, message: "Event registered successfully!", event: newEvent });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server error while registering event." });
    }
};

exports.getAllEvents = async (req, res) => {
    try {
        const { category } = req.query;
        const filter = category ? { category } : {};
        const events = await Event.find(filter).populate("venue").sort({ createdAt: -1 });
        res.json({ success: true, count: events.length, events });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error fetching events." });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate("venue");

        if (!event) return res.status(404).json({ success: false, message: "Event not found." });

        res.json({ success: true, event });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error fetching event details." });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await Event.findById(id);
        if (!event) return res.status(404).json({ success: false, message: "Event not found." });

        if (req.file && event.image) {
            const oldImagePath = path.join(__dirname, "..", "..", "shared", "uploads", "events", event.image);
            if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
            event.image = req.file.filename;
        }

        event.title = req.body.title ?? event.title;
        event.description = req.body.description ?? event.description;
        event.startDate = req.body.startDate ?? event.startDate;
        event.endDate = req.body.endDate ?? event.endDate;
        event.category = req.body.category ?? event.category;
        event.venue = req.body.venue ?? event.venue;
        event.attendees = req.body.attendees ?? event.attendees;

        await event.save();

        res.json({ success: true, message: "Event updated successfully.", event });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error updating event." });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ success: false, message: "Event not found." });

        if (event.image) {
            const imagePath = path.join(__dirname, "..", "..", "shared", "uploads", "events", event.image);
            if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
        }

        await Event.findByIdAndDelete(req.params.id);

        res.json({ success: true, message: "Event deleted successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error deleting event." });
    }
};
