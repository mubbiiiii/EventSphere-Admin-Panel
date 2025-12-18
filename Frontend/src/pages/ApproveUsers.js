import React, { useState, useEffect } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"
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
  Tooltip
} from "@mui/material"
import BlockIcon from "@mui/icons-material/Block"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"

export default function ApproveUsers() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/pending-users")
      setUsers(res.data)
    } catch { }
  }

  const approveUser = async (id) => {
    try {
      await axios.put(`http://localhost:5000/approve/${id}`)
      fetchUsers()
    } catch { }
  }

  const disableUser = async (id) => {
    try {
      await axios.put(`http://localhost:5000/disable/${id}`)
      fetchUsers()
    } catch { }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <>
      <Navbar />
      <Box className="min-h-screen bg-slate-100 p-8">
        <Card className="border border-slate-200 shadow-lg">
          <CardContent className="p-8">
            <Typography variant="h4" className="font-bold mb-6">
              Pending Users
            </Typography>

            {users.length === 0 ? (
              <Typography className="text-center text-slate-600 py-8">
                No pending approval requests.
              </Typography>
            ) : (
              <Table>
                <TableHead className="bg-blue-600">
                  <TableRow>
                    <TableCell className="text-white">Name</TableCell>
                    <TableCell className="text-white">Email</TableCell>
                    <TableCell className="text-white">Contact</TableCell>
                    <TableCell align="center" className="text-white">
                      Action
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id} className="hover:bg-slate-100">
                      <TableCell>{u.fullname}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{u.contact}</TableCell>

                      <TableCell align="center">
                        <div className="flex justify-center gap-3">
                          <Tooltip title="Approve">
                            <IconButton onClick={() => approveUser(u._id)}>
                              <CheckCircleIcon className="text-green-600" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Disable">
                            <IconButton onClick={() => disableUser(u._id)}>
                              <BlockIcon className="text-red-600" />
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
