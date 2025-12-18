import React, { useState, useEffect } from "react"
import axios from "axios"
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
} from "@mui/material"
import Navbar from "../components/Navbar"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"

export default function HallList() {
  const [halls, setHalls] = useState([])
  const [editId, setEditId] = useState(null)
  const [editData, setEditData] = useState({ event: "", hall: "" })

  const fetchHalls = async () => {
    try {
      const res = await axios.get("http://localhost:5000/gethalls")
      setHalls(res.data.data)
    } catch {}
  }

  const deleteHall = async (id) => {
    if (!window.confirm("Are you sure you want to delete this hall?")) return
    try {
      await axios.delete(`http://localhost:5000/halls/${id}`)
      fetchHalls()
    } catch {}
  }

  const approveHall = async (id) => {
    try {
      await axios.put(`http://localhost:5000/halls/approve/${id}`)
      fetchHalls()
    } catch {}
  }

  const editHall = (hall) => {
    setEditData({ event: hall.event, hall: hall.hall })
    setEditId(hall._id)
  }

  const updateHall = async () => {
    try {
      await axios.put(`http://localhost:5000/halls/${editId}`, editData)
      fetchHalls()
      setEditId(null)
      setEditData({ event: "", hall: "" })
    } catch {}
  }

  const handleInputChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  useEffect(() => {
    fetchHalls()
  }, [])

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <Card className="border border-slate-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
              🏛 Hall Management
            </Typography>

            {halls.length === 0 ? (
              <Typography className="text-slate-600 text-center py-8">
                No halls available.
              </Typography>
            ) : (
              <Table>
                <TableHead className="bg-gradient-to-r from-blue-500 to-purple-500">
                  <TableRow>
                    <TableCell className="text-white font-semibold">Event Name</TableCell>
                    <TableCell className="text-white font-semibold">Hall Name</TableCell>
                    <TableCell className="text-white font-semibold text-center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {halls.map((hall) => (
                    <TableRow key={hall._id} className="hover:bg-slate-100 transition cursor-pointer">
                      <TableCell>{hall.event}</TableCell>
                      <TableCell>{hall.hall}</TableCell>
                      <TableCell align="center">
                        <div className="flex justify-center gap-3">
                          <Tooltip title="Edit">
                            <IconButton onClick={() => editHall(hall)}>
                              <EditIcon className="text-blue-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Delete">
                            <IconButton onClick={() => deleteHall(hall._id)}>
                              <DeleteIcon className="text-red-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Approve">
                            <IconButton onClick={() => approveHall(hall._id)}>
                              <CheckCircleIcon className="text-green-600" />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            {editId && (
              <Box className="flex flex-col gap-4 max-w-md mx-auto mt-6">
                <TextField
                  name="event"
                  label="Event Name"
                  variant="outlined"
                  value={editData.event}
                  onChange={handleInputChange}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f5f5f5" } }}
                />
                <TextField
                  name="hall"
                  label="Hall Name"
                  variant="outlined"
                  value={editData.hall}
                  onChange={handleInputChange}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2, backgroundColor: "#f5f5f5" } }}
                />
                <Button
                  variant="contained"
                  sx={{ backgroundColor: "#1976d2", color: "white", "&:hover": { backgroundColor: "#1565c0" } }}
                  onClick={updateHall}
                >
                  Update
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </>
  )
}
