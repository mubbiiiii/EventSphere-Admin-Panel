import { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import Navbar from "../components/Navbar";

export default function Event() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [category, setCategory] = useState("");
  const [attendees, setAttendees] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [venue, setVenue] = useState("");
  const [venues, setVenues] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/venues")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setVenues(data.venues);
      })
      .catch(console.error);
  }, []);

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (!venue) return alert("Please select a venue");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("startDate", startDate);
    formData.append("endDate", endDate);
    formData.append("category", category);
    formData.append("attendees", attendees);
    formData.append("venue", venue);
    if (imageFile) formData.append("image", imageFile);

    try {
      let result = await fetch("http://localhost:5000/events", {
        method: "POST",
        body: formData,
      });
      result = await result.json();

      if (result.success) {
        alert("Event registered successfully");
        setTitle("");
        setDescription("");
        setStartDate("");
        setEndDate("");
        setCategory("");
        setAttendees("");
        setVenue("");
        setImageFile(null);
      } else {
        alert("Failed to register event");
      }
    } catch {
      alert("Error submitting form");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="hover:shadow-2xl transition-shadow duration-300 border border-slate-200">
            <CardContent className="p-8">
              <Typography variant="h4" className="font-bold text-slate-800 mb-6">
                Event Registration
              </Typography>

              <form onSubmit={handleOnSubmit} className="space-y-6">
                <TextField
                  label="Event Title"
                  fullWidth
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  variant="outlined"
                  required
                  className="bg-white"
                />

                <TextField
                  label="Event Description"
                  fullWidth
                  multiline
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  variant="outlined"
                  required
                  className="bg-white"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TextField
                    label="Start Date"
                    type="date"
                    fullWidth
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                    className="bg-white"
                  />
                  <TextField
                    label="End Date"
                    type="date"
                    fullWidth
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                  <Typography className="text-slate-700 font-semibold mb-3">Event Category</Typography>
                  <RadioGroup
                    row
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="gap-4"
                  >
                    {["Exhibition", "Workshop", "Seminar", "Conference"].map((cat) => (
                      <FormControlLabel
                        key={cat}
                        value={cat}
                        control={<Radio className="text-blue-500" />}
                        label={cat}
                        className="bg-white px-4 py-2 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                      />
                    ))}
                  </RadioGroup>
                </div>

                <FormControl fullWidth className="bg-white">
                  <InputLabel id="venue-label">Select Venue</InputLabel>
                  <Select
                    labelId="venue-label"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    required
                  >
                    {venues.map((v) => (
                      <MenuItem key={v._id} value={v._id}>
                        {v.name} - {v.location || "No location"}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Expected Attendees"
                  type="number"
                  fullWidth
                  value={attendees}
                  onChange={(e) => setAttendees(e.target.value)}
                  required
                  className="bg-white"
                />

                <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border-2 border-dashed border-purple-200">
                  <Typography className="text-slate-700 font-semibold mb-3">Event Image</Typography>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    className="w-full text-slate-600 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-blue-500 file:to-purple-500 file:text-white file:font-medium file:cursor-pointer hover:file:from-blue-600 hover:file:to-purple-600 file:transition-all file:duration-300"
                  />
                  {imageFile && (
                    <Typography className="text-sm text-slate-600 mt-2">Selected: {imageFile.name}</Typography>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-3 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Register Event
                  </Button>

                  <Button
                    type="button"
                    onClick={() => {
                      setTitle("");
                      setDescription("");
                      setStartDate("");
                      setEndDate("");
                      setCategory("");
                      setAttendees("");
                      setVenue("");
                      setImageFile(null);
                    }}
                    fullWidth
                    variant="outlined"
                    className="border-2 border-slate-300 text-slate-700 font-medium py-3 hover:bg-slate-100 hover:border-slate-400 transition-all duration-300"
                  >
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
