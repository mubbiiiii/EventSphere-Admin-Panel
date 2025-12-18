const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent,
} = require("../controllers/EventController");

const router = express.Router();

const SHARED_UPLOADS = path.resolve(__dirname, "../../../shared/uploads");
const EVENTS_PATH = path.join(SHARED_UPLOADS, "events");

if (!fs.existsSync(EVENTS_PATH)) fs.mkdirSync(EVENTS_PATH, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, EVENTS_PATH),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

router.post("/events", upload.single("image"), createEvent);
router.get("/events", getAllEvents);
router.get("/events/:id", getEventById);
router.put("/events/:id", upload.single("image"), updateEvent);
router.delete("/events/:id", deleteEvent);

module.exports = router;
