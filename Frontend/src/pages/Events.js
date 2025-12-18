import React, { useEffect, useState } from "react";
import {
    Box,
    Card,
    CardHeader,
    CardContent,
    Avatar,
    Typography,
    CardMedia,
    IconButton,
    Tooltip,
    Grid,
    Chip,
    Button,
    Modal,
    TextField,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import PlaceIcon from "@mui/icons-material/Place";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [venues, setVenues] = useState([]);
    const [openEdit, setOpenEdit] = useState(false);
    const [editEventData, setEditEventData] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);

    const navigate = useNavigate();

    const fetchEvents = async () => {
        try {
            const response = await axios.get("http://localhost:5000/events");
            if (response.data.success) setEvents(response.data.events);
        } catch (err) {
            console.error("Error fetching events:", err);
        }
    };

    const fetchVenues = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/venues");
            if (res.data.success) setVenues(res.data.venues);
        } catch (err) {
            console.error("Error fetching venues:", err);
        }
    };

    useEffect(() => {
        fetchEvents();
        fetchVenues();
    }, []);

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        if (!window.confirm("Are you sure you want to delete this event?")) return;
        try {
            const res = await axios.delete(`http://localhost:5000/events/${id}`);
            if (res.data.success) setEvents(events.filter((ev) => ev._id !== id));
        } catch (err) {
            console.error("Error deleting event:", err);
        }
    };

    const handleOpenEdit = (event, e) => {
        e.stopPropagation();
        setEditEventData(event);
        setPreviewImage(
            event.image ? `http://localhost:5000/uploads/events/${event.image}` : null
        );
        setOpenEdit(true);
    };

    const handleCloseEdit = () => {
        setOpenEdit(false);
        setEditEventData(null);
        setPreviewImage(null);
    };

    const handleEditChange = (e) => {
        setEditEventData({ ...editEventData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setEditEventData({ ...editEventData, image: file });
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSaveEdit = async () => {
        const formData = new FormData();
        Object.keys(editEventData).forEach((key) => {
            formData.append(key, editEventData[key]);
        });

        try {
            const res = await axios.put(
                `http://localhost:5000/events/${editEventData._id}`,
                formData
            );
            if (res.data.success) {
                handleCloseEdit();
                fetchEvents();
            }
        } catch (err) {
            console.error("Error updating event:", err);
        }
    };

    return (
        <>
            <Navbar />

            <Box className="min-h-screen bg-slate-50 md:p-8">
                <Typography
                    variant="h4"
                    className="font-bold text-slate-800 mb-6 sm:mb-8 text-center md:text-left"
                >
                    Upcoming Events & Exhibitions
                </Typography>

                {events.length === 0 ? (
                    <div className="flex items-center justify-center min-h-[300px] sm:min-h-[400px] p-4">
                        <Card className="max-w-md w-full hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="p-6 sm:p-12 text-center">
                                <div className="bg-slate-100 p-4 rounded-full w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 flex items-center justify-center">
                                    <EventIcon className="text-slate-400" style={{ fontSize: 40 }} />
                                </div>
                                <Typography variant="h6" className="text-slate-600 font-medium">
                                    No events available at the moment.
                                </Typography>
                            </CardContent>
                        </Card>
                    </div>
                ) : (
                    <Grid container spacing={3} justifyContent="center" className="mt-5">
                        {events.map((event) => (
                            <Grid item xs={12} sm={6} md={4} lg={3} key={event._id}>
                                <Card
                                    onClick={() => navigate(`/EventDetails/${event._id}`)}
                                    className="h-full flex flex-col cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 rounded-xl overflow-hidden"
                                >
                                    <CardMedia
                                        component="img"
                                        image={
                                            event.image
                                                ? `http://localhost:5000/uploads/events/${event.image}`
                                                : "/images/default-event.jpg"
                                        }
                                        alt={event.title}
                                        sx={{
                                            width: "100%",
                                            height: 180,
                                            objectFit: "cover",
                                            objectPosition: "center",
                                            display: "block",
                                        }}
                                    />

                                    <CardHeader
                                        avatar={
                                            <Avatar className="bg-gradient-to-br from-blue-500 to-purple-500">
                                                {event.title?.charAt(0).toUpperCase() || "E"}
                                            </Avatar>
                                        }
                                        action={
                                            <div className="flex gap-1">
                                                <Tooltip title="Edit Event">
                                                    <IconButton
                                                        onClick={(e) => handleOpenEdit(event, e)}
                                                        className="hover:bg-yellow-50 transition-colors"
                                                    >
                                                        <EditIcon className="text-yellow-600" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete Event">
                                                    <IconButton
                                                        onClick={(e) => handleDelete(event._id, e)}
                                                        className="hover:bg-red-50 transition-colors"
                                                    >
                                                        <DeleteIcon className="text-red-600" />
                                                    </IconButton>
                                                </Tooltip>
                                            </div>
                                        }
                                        title={
                                            <Typography className="font-bold text-slate-800 text-sm sm:text-base">
                                                {event.title}
                                            </Typography>
                                        }
                                        subheader={
                                            <Typography className="text-slate-500 text-xs sm:text-sm">
                                                {new Date(event.startDate).toLocaleDateString()} →{' '}
                                                {new Date(event.endDate).toLocaleDateString()}
                                            </Typography>
                                        }
                                    />

                                    <CardContent className="flex-1 flex flex-col">
                                        <Chip
                                            label={event.category}
                                            size="small"
                                            className="mb-3 bg-indigo-100 text-indigo-700 font-medium"
                                        />

                                        <Typography className="text-slate-600 mb-4 text-sm flex-1">
                                            {event.description.length > 100
                                                ? event.description.slice(0, 100) + "..."
                                                : event.description}
                                        </Typography>

                                        <Box className="flex items-center gap-2 mb-2">
                                            <EventIcon fontSize="small" className="text-blue-500" />
                                            <Typography className="text-slate-600 text-xs sm:text-sm">
                                                {new Date(event.startDate).toLocaleDateString()}
                                            </Typography>
                                        </Box>

                                        <Box className="flex items-center gap-2 mb-4">
                                            <PlaceIcon fontSize="small" className="text-emerald-500" />
                                            <Typography className="text-slate-600 text-xs sm:text-sm">
                                                {event.venue?.name || "Unknown Venue"}
                                            </Typography>
                                        </Box>

                                        <Button
                                            fullWidth
                                            variant="contained"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate(`/EventDetails/${event._id}`);
                                            }}
                                            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                                        >
                                            View Details
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>

            <Modal open={openEdit} onClose={handleCloseEdit}>
                <Box
                    sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                        width: { xs: "90%", sm: 500 },
                        maxHeight: "90vh",
                        overflowY: "auto",
                    }}
                >
                    <Typography variant="h6" fontWeight="bold" mb={3}>
                        Edit Event
                    </Typography>

                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Title"
                                name="title"
                                value={editEventData?.title || ""}
                                onChange={handleEditChange}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                name="description"
                                value={editEventData?.description || ""}
                                onChange={handleEditChange}
                                multiline
                                rows={3}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Typography variant="subtitle1" mb={1}>
                                Category
                            </Typography>
                            <RadioGroup
                                row
                                value={editEventData?.category || ""}
                                onChange={(e) =>
                                    setEditEventData({ ...editEventData, category: e.target.value })
                                }
                            >
                                {["Exhibition", "Workshop", "Seminar", "Conference"].map((cat) => (
                                    <FormControlLabel
                                        key={cat}
                                        value={cat}
                                        control={<Radio />}
                                        label={cat}
                                    />
                                ))}
                            </RadioGroup>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="date"
                                label="Start Date"
                                name="startDate"
                                value={editEventData?.startDate?.slice(0, 10) || ""}
                                onChange={handleEditChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                type="date"
                                label="End Date"
                                name="endDate"
                                value={editEventData?.endDate?.slice(0, 10) || ""}
                                onChange={handleEditChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel id="edit-venue-label">Venue</InputLabel>
                                <Select
                                    labelId="edit-venue-label"
                                    name="venue"
                                    value={editEventData?.venue || ""}
                                    onChange={handleEditChange}
                                    required
                                >
                                    {venues.map((v) => (
                                        <MenuItem key={v._id} value={v._id}>
                                            {v.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <Typography variant="subtitle1" mb={1}>
                                Event Image
                            </Typography>
                            {previewImage && (
                                <Box
                                    component="img"
                                    src={previewImage}
                                    alt="Preview"
                                    sx={{
                                        width: "100%",
                                        height: 200,
                                        objectFit: "cover",
                                        borderRadius: 1,
                                        mb: 2,
                                    }}
                                />
                            )}
                            <Button variant="contained" component="label" fullWidth>
                                Upload New Image
                                <input type="file" hidden onChange={handleImageChange} />
                            </Button>
                        </Grid>
                    </Grid>

                    <Box mt={3} display="flex" justifyContent="flex-end" gap={2} flexWrap="wrap">
                        <Button variant="outlined" onClick={handleCloseEdit}>
                            Cancel
                        </Button>
                        <Button variant="contained" onClick={handleSaveEdit}>
                            Save Changes
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </>
    );
}