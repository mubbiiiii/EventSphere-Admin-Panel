import { useEffect, useState } from "react"
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material"
import Navbar from "../components/Navbar"
import axios from "axios"

export default function AddHall() {
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState("")
  const [hallName, setHallName] = useState("")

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedEvent || !hallName) return alert("⚠️ Please select an event and enter hall name")

    try {
      const res = await axios.post("http://localhost:5000/addhall", {
        event: selectedEvent,
        hall: hallName,
      })
      if (res.data.success) {
        alert("🏛 Hall assigned successfully!")
        setSelectedEvent("")
        setHallName("")
      } else {
        alert("❌ Failed to assign hall")
      }
    } catch (err) {
      console.error(err)
      alert("⚠️ Error assigning hall")
    }
  }

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex justify-center items-start">
        <Card className="w-full max-w-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
              🏛 Assign Hall to Event
            </Typography>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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

              <TextField
                label="Hall Name"
                placeholder="e.g. Hall 1, Main Auditorium, Green Hall"
                fullWidth
                value={hallName}
                onChange={(e) => setHallName(e.target.value)}
                required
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
                  ✅ Assign Hall
                </Button>

                <Button
                  type="button"
                  fullWidth
                  variant="outlined"
                  sx={{ borderColor: "#d32f2f", color: "#d32f2f" }}
                  onClick={() => {
                    setSelectedEvent("")
                    setHallName("")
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
