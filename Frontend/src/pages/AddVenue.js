import { useState, useEffect } from "react"
import {
    TextField,
    Button,
    Card,
    CardContent,
    Typography,
    Grid,
    Box,
    IconButton
} from "@mui/material"
import { AddCircle, RemoveCircle } from "@mui/icons-material"
import Navbar from "../components/Navbar"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"

export default function AddVenue() {
    const navigate = useNavigate()
    const { id } = useParams()

    const [venue, setVenue] = useState({
        name: "",
        description: "",
        location: "",
        halls: [{ name: "", capacity: "", booths: [{ name: "" }] }]
    })

    const fetchVenue = async () => {
        if (!id) return
        try {
            const res = await axios.get(`http://localhost:5000/api/venues/${id}`)
            if (res.data.success) setVenue(res.data.venue)
        } catch (err) { console.error(err) }
    }

    useEffect(() => { fetchVenue() }, [id])

    const handleChange = (e, hallIdx = null, boothIdx = null) => {
        const { name, value } = e.target

        if (hallIdx !== null && boothIdx === null) {
            let newHalls = [...venue.halls]
            if (!newHalls[hallIdx]) newHalls[hallIdx] = { name: "", capacity: "", booths: [] }
            newHalls[hallIdx][name] = value
            setVenue({ ...venue, halls: newHalls })
        } else if (hallIdx !== null && boothIdx !== null) {
            let newHalls = [...venue.halls]
            if (!newHalls[hallIdx]) newHalls[hallIdx] = { name: "", capacity: "", booths: [] }
            if (!newHalls[hallIdx].booths[boothIdx]) newHalls[hallIdx].booths[boothIdx] = { name: "" }
            newHalls[hallIdx].booths[boothIdx][name] = value
            setVenue({ ...venue, halls: newHalls })
        } else {
            setVenue({ ...venue, [name]: value })
        }
    }

    const addHall = () => {
        setVenue({
            ...venue,
            halls: [...venue.halls, { name: "", capacity: "", booths: [{ name: "" }] }]
        })
    }
    const removeHall = (idx) => setVenue({ ...venue, halls: venue.halls.filter((_, i) => i !== idx) })
    const addBooth = (hallIdx) => {
        const newHalls = [...venue.halls]
        if (!newHalls[hallIdx].booths) newHalls[hallIdx].booths = []
        newHalls[hallIdx].booths.push({ name: "" })
        setVenue({ ...venue, halls: newHalls })
    }
    const removeBooth = (hallIdx, boothIdx) => {
        const newHalls = [...venue.halls]
        newHalls[hallIdx].booths = newHalls[hallIdx].booths.filter((_, i) => i !== boothIdx)
        setVenue({ ...venue, halls: newHalls })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (id) await axios.put(`http://localhost:5000/api/venues/${id}`, venue)
            else await axios.post("http://localhost:5000/api/venues", venue)
            navigate("/VenueList")
        } catch (err) { console.error(err) }
    }

    return (
        <>
            <Navbar />
            <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <div className="max-w-4xl mx-auto">
                    <Card className="hover:shadow-2xl transition-shadow duration-300 border border-slate-200">
                        <CardContent className="p-8">
                            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
                                {id ? "Edit Venue" : "Add New Venue"}
                            </Typography>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <TextField label="Venue Name" fullWidth name="name" value={venue.name} onChange={handleChange} required className="bg-white" />
                                <TextField label="Description" fullWidth name="description" value={venue.description} onChange={handleChange} multiline rows={3} required className="bg-white" />
                                <TextField label="Location" fullWidth name="location" value={venue.location} onChange={handleChange} className="bg-white" />

                                {venue.halls.map((hall, hallIdx) => (
                                    <Box key={hallIdx} sx={{ p: 3, border: '1px solid #ccc', borderRadius: 2, mb: 3 }}>
                                        <Grid container spacing={2} alignItems="center">
                                            <Grid item xs={10}>
                                                <TextField label="Hall Name" name="name" value={hall.name} onChange={(e) => handleChange(e, hallIdx)} fullWidth sx={{ mb: 1 }} />
                                                <TextField label="Capacity" name="capacity" type="number" value={hall.capacity} onChange={(e) => handleChange(e, hallIdx)} fullWidth sx={{ mb: 1 }} />
                                            </Grid>
                                            <Grid item xs={2}>
                                                <IconButton color="error" onClick={() => removeHall(hallIdx)}><RemoveCircle /></IconButton>
                                            </Grid>

                                            {hall.booths.map((booth, boothIdx) => (
                                                <Grid container item xs={12} spacing={1} key={boothIdx} alignItems="center">
                                                    <Grid item xs={10}>
                                                        <TextField label="Booth Name" name="name" value={booth.name} onChange={(e) => handleChange(e, hallIdx, boothIdx)} fullWidth sx={{ mb: 1 }} />
                                                    </Grid>
                                                    <Grid item xs={2}>
                                                        <IconButton color="error" onClick={() => removeBooth(hallIdx, boothIdx)}><RemoveCircle /></IconButton>
                                                    </Grid>
                                                </Grid>
                                            ))}
                                            <Button variant="outlined" startIcon={<AddCircle />} onClick={() => addBooth(hallIdx)}>Add Booth</Button>
                                        </Grid>
                                    </Box>
                                ))}

                                <Button variant="outlined" startIcon={<AddCircle />} onClick={addHall} sx={{ mb: 2 }}>Add Hall</Button>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                    <Button type="submit" variant="contained" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                                        {id ? "Update Venue" : "Add Venue"}
                                    </Button>
                                    <Button type="reset" variant="outlined" className="border-2 border-slate-300 text-slate-700 font-medium py-3 hover:bg-slate-100 hover:border-slate-400 transition-all duration-300">
                                        Reset
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </Box>
        </>
    )
}
