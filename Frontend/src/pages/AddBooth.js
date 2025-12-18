import { useEffect, useState } from "react"
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material"
import Navbar from "../components/Navbar"
import axios from "axios"

export default function AddBooth() {
  const [events, setEvents] = useState([])
  const [halls, setHalls] = useState([])
  const [selectedEvent, setSelectedEvent] = useState("")
  const [selectedHall, setSelectedHall] = useState("")
  const [boothName, setBoothName] = useState("")
  const [boothDescription, setBoothDescription] = useState("")

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/events")
        setEvents(res.data.events || res.data || [])
      } catch (err) {
        console.error("Error fetching events:", err)
      }
    }
    fetchEvents()
  }, [])

  useEffect(() => {
    const fetchHalls = async () => {
      if (!selectedEvent) return setHalls([])
      try {
        const res = await axios.get(`http://localhost:5000/halls?event=${selectedEvent}`)
        setHalls(res.data.data || [])
      } catch (err) {
        console.error("Error fetching halls:", err)
        setHalls([])
      }
    }
    fetchHalls()
  }, [selectedEvent])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedEvent || !selectedHall || !boothName.trim())
      return alert("⚠️ Please select an event, hall, and enter a booth name")

    try {
      const res = await axios.post("http://localhost:5000/api/addbooth", {
        event: selectedEvent,
        hall: selectedHall,
        name: boothName.trim(),
        description: boothDescription.trim(),
      })
      if (res.data.success) {
        alert("🎪 Booth added successfully!")
        setSelectedEvent("")
        setSelectedHall("")
        setBoothName("")
        setBoothDescription("")
      } else {
        alert("❌ Failed to add booth")
      }
    } catch (err) {
      console.error(err)
      alert("⚠️ Error adding booth")
    }
  }

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex justify-center items-start">
        <Card className="w-full max-w-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
              🎪 Add Booth to Event
            </Typography>

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <FormControl fullWidth>
                <InputLabel>Select Event</InputLabel>
                <Select
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                  required
                  sx={{ backgroundColor: "#f5f5f5", borderRadius: 2 }}
                >
                  <MenuItem value="">
                    <em>-- Choose an Event --</em>
                  </MenuItem>
                  {events.map((event) => (
                    <MenuItem key={event._id || event.id} value={event.title}>
                      {event.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth disabled={!selectedEvent}>
                <InputLabel>Select Hall</InputLabel>
                <Select
                  value={selectedHall}
                  onChange={(e) => setSelectedHall(e.target.value)}
                  sx={{ backgroundColor: "#f5f5f5", borderRadius: 2 }}
                  required
                >
                  <MenuItem value="">
                    <em>-- Choose a Hall --</em>
                  </MenuItem>
                  {halls.length === 0 ? (
                    <MenuItem disabled>No halls available</MenuItem>
                  ) : (
                    halls.map((hall) => (
                      <MenuItem key={hall._id} value={hall.hall}>
                        {hall.hall}
                      </MenuItem>
                    ))
                  )}
                </Select>
              </FormControl>

              <TextField
                label="Booth Name"
                placeholder="e.g. Booth A, Tech Booth, Food Stall"
                fullWidth
                value={boothName}
                onChange={(e) => setBoothName(e.target.value)}
                required
                sx={{ backgroundColor: "#f5f5f5", borderRadius: 2 }}
              />

              <TextField
                label="Booth Width x Height"
                placeholder="e.g. 40ft X 20ft"
                fullWidth
                value={boothDescription}
                onChange={(e) => setBoothDescription(e.target.value)}
                sx={{ backgroundColor: "#f5f5f5", borderRadius: 2 }}
              />

              <Box className="flex gap-4">
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    background: "linear-gradient(to right, #1976d2, #9c27b0)",
                    color: "white",
                    "&:hover": { background: "linear-gradient(to right, #1565c0, #8e24aa)" },
                  }}
                >
                  ✅ Add Booth
                </Button>

                <Button
                  type="button"
                  fullWidth
                  variant="outlined"
                  sx={{ borderColor: "#d32f2f", color: "#d32f2f" }}
                  onClick={() => {
                    setSelectedEvent("")
                    setSelectedHall("")
                    setBoothName("")
                    setBoothDescription("")
                  }}
                >
                  🗑 Reset
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </>
  )
}
