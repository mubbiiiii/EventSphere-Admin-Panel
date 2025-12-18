import React, { useState, useEffect } from "react"
import axios from "axios"
import { Box, TextField, Button, Card, CardContent, Typography, Avatar } from "@mui/material"
import Navbar from "../components/Navbar"

export default function FetchUser() {
  const [user, setUser] = useState([])
  const [editId, setEditId] = useState(null)
  const [editData, setEditData] = useState({ fullname: "", email: "", contact: "" })

  const getuser = async () => {
    const res = await axios.get('http://localhost:5000/api/auth/fetchUsers')
    setUser(res.data.filter(u => u.role === "attendee"))
  }

  const handledelete = async (id) => {
    await axios.delete(`http://localhost:5000/deleteuser/${id}`)
    getuser()
  }

  const handleapprove = async (id) => {
    await axios.put(`http://localhost:5000/approve/${id}`)
    getuser()
  }

  const handleEdit = (usr) => {
    setEditData({ fullname: usr.fullname, email: usr.email, contact: usr.contact })
    setEditId(usr._id)
  }

  const handleupdate = async () => {
    await axios.put(`http://localhost:5000/edituser/${editId}`, editData)
    getuser()
    setEditId(null)
    setEditData({ fullname: "", email: "", contact: "" })
  }

  useEffect(() => {
    getuser()
  }, [])

  return (
    <>
      <Navbar />
      <div className="min-h-screen pt-20 p-8">
        <Typography variant="h4" className="font-bold mb-8">Users</Typography>

        <table className="w-full bg-white rounded shadow">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {user.map(usr => (
              <tr key={usr._id} className="border-b">
                <td className="px-4 py-3">{usr.fullname}</td>
                <td className="px-4 py-3">{usr.email}</td>
                <td className="px-4 py-3">{usr.contact}</td>
                <td className="px-4 py-3">
                  <Avatar src={`http://localhost:5000${usr.imageUrl}`} />
                </td>
                <td className="px-4 py-3 flex gap-2 justify-center">
                  <Button onClick={() => handleEdit(usr)}>Edit</Button>
                  <Button color="error" onClick={() => handledelete(usr._id)}>Delete</Button>
                  <Button onClick={() => handleapprove(usr._id)}>Approve</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {editId && (
          <Card className="max-w-lg mx-auto mt-8 p-6">
            <TextField label="Name" name="fullname" value={editData.fullname} onChange={e => setEditData({ ...editData, fullname: e.target.value })} fullWidth />
            <TextField label="Email" value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} fullWidth className="mt-4" />
            <TextField label="Contact" value={editData.contact} onChange={e => setEditData({ ...editData, contact: e.target.value })} fullWidth className="mt-4" />

            <div className="flex gap-3 mt-6">
              <Button variant="contained" onClick={handleupdate} fullWidth>Update</Button>
              <Button variant="outlined" fullWidth onClick={() => setEditId(null)}>Cancel</Button>
            </div>
          </Card>
        )}
      </div>
    </>
  )
}
