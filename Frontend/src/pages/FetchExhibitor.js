import React, { useState, useEffect } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"
import {
  Box, Card, CardContent, Typography, Table, TableHead, TableRow, TableCell, TableBody,
  Button, Dialog, DialogContent, DialogActions, TextField
} from "@mui/material"

export default function FetchExhibitor() {
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)
  const [editData, setEditData] = useState({ fullname: "", email: "", contact: "" })
  const [open, setOpen] = useState(false)

  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:5000/api/auth/fetchExhibitors')
    setUsers(res.data.filter(u => u.role === "exhibitor"))
  }

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/auth/user/${id}`)
    fetchUsers()
  }

  const approveUser = async (id) => {
    let res = await axios.put(`http://localhost:5000/api/auth/approve/${id}`)
    alert(res.data.message)

    fetchUsers()
  }

  const openEdit = (usr) => {
    setEditId(usr._id)
    setEditData({ fullname: usr.fullname, email: usr.email, contact: usr.contact })
    setOpen(true)
  }

  const updateUser = async () => {
    await axios.put(`http://localhost:5000/edituser/${editId}`, editData)
    setOpen(false)
    fetchUsers()
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <>
      <Navbar />
      <Box className="min-h-screen p-8">
        <Card className="p-6 shadow">
          <Typography variant="h4" className="font-bold mb-6">Exhibitors</Typography>

          <Table>
            <TableHead className="bg-slate-800">
              <TableRow>
                <TableCell sx={{ color: '#fff' }}>Image</TableCell>
                <TableCell sx={{ color: '#fff' }}>Name</TableCell>
                <TableCell sx={{ color: '#fff' }}>Email</TableCell>
                <TableCell sx={{ color: '#fff' }}>Contact</TableCell>
                <TableCell sx={{ color: '#fff' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map(u => (
                <TableRow key={u._id}>
                  <TableCell>
                    <img
                      src={`http://localhost:5000/uploads/profile/${u.profileImage || 'default-user.png'}`}
                      className="w-12 h-12 rounded-full object-cover border"
                    />
                  </TableCell>
                  <TableCell>{u.fullname}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.contact}</TableCell>

                  <TableCell align="center">
                    {u.status === "approved" ? (
                      <Button disabled>Approved</Button>
                    ) : (
                      <Button onClick={() => approveUser(u._id)}>Approve</Button>
                    )}
                    <Button color="error" onClick={() => deleteUser(u._id)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </Card>
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent>
          <TextField fullWidth label="Full Name" value={editData.fullname} onChange={e => setEditData({ ...editData, fullname: e.target.value })} />
          <TextField fullWidth label="Email" value={editData.email} className="mt-3" onChange={e => setEditData({ ...editData, email: e.target.value })} />
          <TextField fullWidth label="Contact" value={editData.contact} className="mt-3" onChange={e => setEditData({ ...editData, contact: e.target.value })} />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={updateUser}>Update</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
