import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Tooltip,
  TextField,
  Button,
} from "@mui/material";
import Navbar from "../components/Navbar";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function BoothDirectory() {
  const [booths, setBooths] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    event: "",
    hall: "",
    name: "",
    description: ""
  });

  // Fetch all booths
  const fetchBooths = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/getbooths");
      setBooths(res.data.data || []);
    } catch (err) {
      console.error("Error fetching booths:", err);
    }
  };

  // Delete booth
  const deleteBooth = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booth?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/booth/${id}`);
      fetchBooths();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  // Edit booth
  const editBooth = (booth) => {
    setEditData({
      event: booth.event,
      hall: booth.hall,
      name: booth.name,
      description: booth.description,
    });
    setEditId(booth._id);
  };

  // Update booth
  const updateBooth = async () => {
    try {
      await axios.put(`http://localhost:5000/api/booth/${editId}`, editData);
      fetchBooths();
      setEditId(null);
      setEditData({ event: "", hall: "", name: "", description: "" });
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleInputChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    fetchBooths();
  }, []);

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <Card className="border border-slate-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
              🎪 Booth Directory
            </Typography>

            {booths.length === 0 ? (
              <Typography className="text-slate-600 text-center py-8">
                No booths added yet.
              </Typography>
            ) : (
              <Table>
                <TableHead className="bg-gradient-to-r from-blue-500 to-purple-500">
                  <TableRow>
                    <TableCell className="text-white font-semibold">Event</TableCell>
                    <TableCell className="text-white font-semibold">Hall</TableCell>
                    <TableCell className="text-white font-semibold">Booth Name</TableCell>
                    <TableCell className="text-white font-semibold">Size</TableCell>
                    <TableCell className="text-white font-semibold text-center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {booths.map((booth) => (
                    <TableRow
                      key={booth._id}
                      className="hover:bg-slate-100 transition cursor-pointer"
                    >
                      <TableCell>{booth.event}</TableCell>
                      <TableCell>{booth.hall}</TableCell>
                      <TableCell>{booth.name}</TableCell>
                      <TableCell>{booth.description}</TableCell>
                      <TableCell align="center">
                        <div className="flex justify-center gap-3">
                          <Tooltip title="Edit">
                            <IconButton onClick={() => editBooth(booth)}>
                              <EditIcon className="text-blue-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Delete">
                            <IconButton onClick={() => deleteBooth(booth._id)}>
                              <DeleteIcon className="text-red-600" />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            {/* Edit form */}
            {editId && (
              <Box className="flex flex-col gap-4 max-w-md mx-auto mt-6">
                <TextField
                  name="event"
                  label="Event Name"
                  variant="outlined"
                  value={editData.event}
                  onChange={handleInputChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f5f5f5"
                    }
                  }}
                />
                <TextField
                  name="hall"
                  label="Hall Name"
                  variant="outlined"
                  value={editData.hall}
                  onChange={handleInputChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f5f5f5"
                    }
                  }}
                />
                <TextField
                  name="name"
                  label="Booth Name"
                  variant="outlined"
                  value={editData.name}
                  onChange={handleInputChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f5f5f5"
                    }
                  }}
                />
                <TextField
                  name="description"
                  label="Booth Size (e.g. 40ft x 20ft)"
                  variant="outlined"
                  value={editData.description}
                  onChange={handleInputChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f5f5f5"
                    }
                  }}
                />
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "#1976d2",
                    color: "white",
                    "&:hover": { backgroundColor: "#1565c0" }
                  }}
                  onClick={updateBooth}
                >
                  Update Booth
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
