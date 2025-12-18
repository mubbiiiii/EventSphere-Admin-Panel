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
  Button,
} from "@mui/material"
import Navbar from "../components/Navbar"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"

export default function ApproveExhibitor() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/fetchApproveExhibitor")
      setUsers(res.data)
    } catch (err) {}
  }

  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/deleteuser/${id}`)
      fetchUsers()
    } catch (err) {}
  }

  const approveUser = async (id) => {
    try {
      await axios.put(`http://localhost:5000/approveuser/${id}`)
      fetchUsers()
    } catch (err) {}
  }

  const editUser = (usr) => {
    // redirect or open modal for editing
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <Card className="border border-slate-200 hover:shadow-xl transition-all duration-300">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold text-slate-800 mb-6">
              Approve Exhibitors
            </Typography>

            {users.length === 0 ? (
              <Typography className="text-slate-600 text-center py-8">
                No exhibitors pending approval.
              </Typography>
            ) : (
              <Table>
                <TableHead className="bg-gradient-to-r from-blue-500 to-purple-500">
                  <TableRow>
                    <TableCell className="text-white font-semibold">Full Name</TableCell>
                    <TableCell className="text-white font-semibold">Email</TableCell>
                    <TableCell className="text-white font-semibold">Contact</TableCell>
                    <TableCell className="text-white font-semibold">Image</TableCell>
                    <TableCell className="text-white font-semibold text-center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {users.map((usr) => (
                    <TableRow key={usr._id} className="hover:bg-slate-100 transition cursor-pointer">
                      <TableCell>{usr.fullname}</TableCell>
                      <TableCell>{usr.email}</TableCell>
                      <TableCell>{usr.contact}</TableCell>
                      <TableCell>
                        {usr.image ? (
                          <img
                            src={`http://localhost:5000/uploads/${usr.image}`}
                            width="60"
                            height="60"
                            className="rounded"
                          />
                        ) : (
                          "No Image"
                        )}
                      </TableCell>
                      <TableCell align="center">
                        <div className="flex justify-center gap-3">
                          <Tooltip title="Edit">
                            <IconButton onClick={() => editUser(usr)}>
                              <EditIcon className="text-blue-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Delete">
                            <IconButton onClick={() => deleteUser(usr._id)}>
                              <DeleteIcon className="text-red-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Approve">
                            <IconButton onClick={() => approveUser(usr._id)}>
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
          </CardContent>
        </Card>
      </Box>
    </>
  )
}
