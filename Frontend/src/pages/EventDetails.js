import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import axios from "axios"
import { jwtDecode } from "jwt-decode"

import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Box,
    Button,
    Divider,
    Stack,
    Grid,
    Chip,
} from "@mui/material"
import Navbar from "../components/Navbar"
import EventIcon from "@mui/icons-material/Event"
import PlaceIcon from "@mui/icons-material/Place"
import PeopleAltIcon from "@mui/icons-material/PeopleAlt"
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth"

export default function EventDetails() {
    const { id } = useParams()
    const [event, setEvent] = useState(null)

    useEffect(() => {
        const fetchSingleEvent = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/events/${id}`)
                setEvent(res.data.event)
            } catch {
                setEvent(null)
            }
        }
        fetchSingleEvent()
    }, [id])

    if (!event)
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
                <Card className="max-w-md w-full hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-12 text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
                        <Typography className="text-slate-600 font-medium text-lg">
                            Loading...
                        </Typography>
                    </CardContent>
                </Card>
            </div>
        )

    const handleRequestBooth = async (hallId, booth) => {
        try {
            const hallIdx = event.venue.halls.findIndex(h => h._id === hallId);
            if (hallIdx === -1) return alert("Hall not found");

            const boothIdx = event.venue.halls[hallIdx].booths.findIndex(b => b._id === booth._id);
            if (boothIdx === -1) return alert("Booth not found");

            const token = localStorage.getItem("token");
            if (!token) return alert("Please log in first");

            const decoded = jwtDecode(token);
            const userId = decoded.id;

            if (booth.requestedUsers?.includes(userId)) {
                return alert("You have already requested this booth");
            }


            console.log(event._id)
            const res = await axios.post("http://localhost:5000/api/venues/request-booth", {
                venueId: event.venue._id,
                hallIdx,
                boothIdx,
                userId,
                eventId: event._id
            });

            if (res.data.success) {
                alert(res.data.message);
                const refreshed = await axios.get(`http://localhost:5000/events/${event._id}`);
                setEvent(refreshed.data.event);
            } else {
                alert(res.data.message || "Failed to request booth");
            }
        } catch (err) {
            console.error(err);
            alert("Error requesting booth");
        }
    };




    return (
        <>
            <Navbar />
            <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <div className="max-w-5xl mx-auto">
                    <Card className="hover:shadow-2xl transition-shadow duration-300 border border-slate-200">
                        <CardMedia
                            component="img"
                            image={
                                event.image
                                    ? `http://localhost:5000/uploads/events/${event.image}`
                                    : "/images/default-event.jpg"
                            }
                            alt={event.title}
                            className="h-96 object-cover"
                        />

                        <CardContent className="p-8">
                            <Typography variant="h4" className="font-bold text-slate-800 mb-4">
                                {event.title}
                            </Typography>

                            <Typography className="text-slate-600 leading-relaxed mb-6">
                                {event.description || "No description available."}
                            </Typography>

                            <Divider className="my-6" />

                            <Stack spacing={3} className="mb-6">
                                <Box className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                                    <div className="bg-blue-500 p-2 rounded-lg mt-1">
                                        <CalendarMonthIcon className="text-white" />
                                    </div>
                                    <Typography className="text-slate-700 flex-1">
                                        <span className="font-bold text-slate-800">Start:</span>{" "}
                                        {event.startDate}
                                    </Typography>
                                </Box>

                                <Box className="flex items-start gap-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                                    <div className="bg-purple-500 p-2 rounded-lg mt-1">
                                        <EventIcon className="text-white" />
                                    </div>
                                    <Typography className="text-slate-700 flex-1">
                                        <span className="font-bold text-slate-800">End:</span>{" "}
                                        {event.endDate}
                                    </Typography>
                                </Box>

                                <Box className="flex items-start gap-4 p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg border border-emerald-100">
                                    <div className="bg-emerald-500 p-2 rounded-lg mt-1">
                                        <PlaceIcon className="text-white" />
                                    </div>
                                    <Typography className="text-slate-700 flex-1">
                                        <span className="font-bold text-slate-800">Venue:</span>{" "}
                                        {event.venue?.name} - {event.venue?.location}
                                    </Typography>
                                </Box>

                                <Box className="flex items-start gap-4 p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-100">
                                    <div className="bg-amber-500 p-2 rounded-lg mt-1">
                                        <PeopleAltIcon className="text-white" />
                                    </div>
                                    <Typography className="text-slate-700 flex-1">
                                        <span className="font-bold text-slate-800">Expected Attendees:</span>{" "}
                                        {event.attendees || "N/A"}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Divider className="my-6" />

                            {/* Halls & Booths */}
                            {event.venue.halls && event.venue.halls.length > 0 && (
                                <>
                                    <Typography variant="h5" className="font-bold text-slate-800 mb-4">
                                        Halls & Booths
                                    </Typography>
                                    {event.venue.halls.map((hall) => (
                                        <Box key={hall._id} className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
                                            <Typography className="text-lg font-semibold text-slate-800 mb-3">
                                                {hall.name} (Capacity: {hall.capacity})
                                            </Typography>
                                            <Grid container spacing={2}>
                                                {hall.booths.map((booth) => (
                                                    <Grid item xs={12} sm={6} md={4} key={booth._id}>
                                                        <Card
                                                            className={`border ${booth.status === "available"
                                                                ? "border-green-300"
                                                                : "border-red-300"
                                                                } hover:shadow-lg transition-all duration-300`}
                                                        >
                                                            <CardContent>
                                                                <Typography className="font-semibold text-slate-800 mb-1">
                                                                    Booth {booth.name}
                                                                </Typography>
                                                                <Chip
                                                                    label={booth.status}
                                                                    color={booth.status === "available" ? "success" : "default"}
                                                                    size="small"
                                                                    className="mb-2"
                                                                />
                                                                {booth.status === "available" && (
                                                                    <Button
                                                                        variant="contained"
                                                                        size="small"
                                                                        fullWidth
                                                                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                                                                        onClick={() => handleRequestBooth(hall._id, booth)}
                                                                    >
                                                                        Request Booth
                                                                    </Button>
                                                                )}
                                                            </CardContent>
                                                        </Card>
                                                    </Grid>
                                                ))}
                                            </Grid>
                                        </Box>
                                    ))}
                                </>
                            )}

                            <Button
                                variant="contained"
                                size="large"
                                fullWidth
                                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                                Register for Event
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </Box>
        </>
    )
}
