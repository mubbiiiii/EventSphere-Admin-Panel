import React, { useEffect, useState } from "react"
import {
    Box,
    Card,
    CardHeader,
    CardContent,
    Avatar,
    Typography,
    Grid,
    Chip,
    IconButton,
    Tooltip,
    Button,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from "@mui/material"
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import DeleteIcon from "@mui/icons-material/Delete"
import EditIcon from "@mui/icons-material/Edit"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"

export default function VenueList() {
    const [venues, setVenues] = useState([])
    const navigate = useNavigate()

    const fetchVenues = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/venues")
            if (res.data.success) setVenues(res.data.venues)
        } catch (err) {
            console.error(err)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this venue?")) return
        try {
            const res = await axios.delete(`http://localhost:5000/api/venues/${id}`)
            if (res.data.success) setVenues(venues.filter(v => v._id !== id))
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => { fetchVenues() }, [])

    return (
        <>
            <Navbar />
            <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <Box className="flex justify-between items-center mb-8 flex-wrap gap-4">
                    <Typography variant="h4" className="font-bold text-slate-800">
                        All Venues
                    </Typography>
                    <Button
                        variant="contained"
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium shadow-md"
                        onClick={() => navigate("/AddVenue")}
                    >
                        Add New Venue
                    </Button>
                </Box>

                {venues.length === 0 ? (
                    <div className="flex items-center justify-center min-h-[400px]">
                        <Card className="max-w-md w-full hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="p-12 text-center">
                                <Typography variant="h6" className="text-slate-600 font-medium">
                                    No venues available
                                </Typography>
                            </CardContent>
                        </Card>
                    </div>
                ) : (
                    <Grid container spacing={4}>
                        {venues.map((venue) => (
                            <Grid item xs={12} sm={6} md={4} key={venue._id}>
                                <Card className="h-full flex flex-col cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200">
                                    <CardHeader
                                        avatar={
                                            <Avatar className="bg-gradient-to-br from-green-500 to-teal-500">
                                                {venue.name?.charAt(0).toUpperCase() || "V"}
                                            </Avatar>
                                        }
                                        action={
                                            <div className="flex gap-1">
                                                <Tooltip title="Edit Venue">
                                                    <IconButton onClick={() => navigate(`/AddVenue/${venue._id}`)}>
                                                        <EditIcon className="text-yellow-600" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete Venue">
                                                    <IconButton onClick={() => handleDelete(venue._id)}>
                                                        <DeleteIcon className="text-red-600" />
                                                    </IconButton>
                                                </Tooltip>
                                            </div>
                                        }
                                        title={
                                            <Typography className="font-bold text-slate-800">{venue.name}</Typography>
                                        }
                                        subheader={
                                            <Typography className="text-slate-500 text-sm">{venue.location || "No location"}</Typography>
                                        }
                                    />
                                    <CardContent className="flex-1 flex flex-col gap-2">
                                        <Typography className="text-slate-600 mb-3 flex-1">
                                            {venue.description.length > 100 ? venue.description.slice(0, 100) + "..." : venue.description}
                                        </Typography>

                                        {venue.halls?.map((hall, hallIdx) => (
                                            <Accordion key={hallIdx} className="bg-gray-50 border border-gray-200 rounded-lg">
                                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                                    <Typography className="font-medium text-slate-800">
                                                        {hall.name} ({hall.booths?.length || 0} booths)
                                                    </Typography>
                                                </AccordionSummary>
                                                <AccordionDetails className="flex flex-col gap-2">
                                                    {hall.booths?.map((booth, boothIdx) => (
                                                        <Box
                                                            key={boothIdx}
                                                            className="flex justify-between items-center p-2 border border-gray-200 rounded-lg bg-white"
                                                        >
                                                            <Typography className="text-slate-700 font-medium">
                                                                {booth.name}
                                                            </Typography>
                                                            {booth.bookedByUser ? (
                                                                <Chip
                                                                    label={`Booked by ${booth.bookedByUser.fullname}`}
                                                                    size="small"
                                                                    color="success"
                                                                />
                                                            ) : (
                                                                <Chip
                                                                    label="Available"
                                                                    size="small"
                                                                    color="default"
                                                                />
                                                            )}
                                                        </Box>
                                                    ))}
                                                </AccordionDetails>
                                            </Accordion>
                                        ))}
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Box>
        </>
    )
}
