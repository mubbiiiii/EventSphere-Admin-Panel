const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./routes/AuthRoutes');
const approveExhibitor = require('./routes/ExhibitorRoutes');
const eventRoutes = require('./routes/EventRoutes');
const hallRoutes = require('./routes/HallRoutes');
const boothRoutes = require('./routes/BoothRoutes');
const venueRoutes = require('./routes/VenueRoutes');

const app = express();

mongoose.connect('mongodb://localhost:27017/eventsphere-ep-db', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('DB connection error:', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: 'http://localhost:3000' }));

const SHARED_UPLOADS = path.resolve(__dirname, '../../shared/uploads');
const PROFILE_PATH = path.join(SHARED_UPLOADS, 'profile');
const EVENTS_PATH = path.join(SHARED_UPLOADS, 'events');

if (!fs.existsSync(PROFILE_PATH)) fs.mkdirSync(PROFILE_PATH, { recursive: true });
if (!fs.existsSync(EVENTS_PATH)) fs.mkdirSync(EVENTS_PATH, { recursive: true });

app.use('/uploads/profile', express.static(PROFILE_PATH));
app.use('/uploads/events', express.static(EVENTS_PATH));

app.use('/api/auth', authRoutes);
app.use('/', approveExhibitor);
app.use('/', eventRoutes);
app.use('/api', boothRoutes);
app.use('/', hallRoutes);
app.use('/api/venues', venueRoutes);

app.get("/", (req, res) => res.send("API is working"));

app.listen(5000, () => console.log("Server running on port 5000"));
