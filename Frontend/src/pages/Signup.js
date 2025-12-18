import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Box, Button, TextField, Typography, Paper, FormControl, InputLabel, Select, MenuItem, Alert, Input } from "@mui/material"

export default function Signup() {
    const navigate = useNavigate()

    const [fullname, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [contact, setContact] = useState("")
    const [website, setWebsite] = useState("")
    const [profileImage, setProfileImage] = useState(null)
    const [role, setRole] = useState("exhibitor")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleOnSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        const formData = new FormData()
        formData.append("fullname", fullname)
        formData.append("email", email)
        formData.append("password", password)
        formData.append("contact", contact)
        formData.append("website", website)
        formData.append("role", role)
        if (profileImage) formData.append("profileImage", profileImage)

        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                body: formData
            })

            const data = await res.json()

            if (res.ok) {
                alert("Signup successful!")
                navigate("/")
            } else setError(data.message || "Signup failed")
        } catch {
            setError("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex justify-center items-center h-screen bg-gradient-to-br from-slate-100 to-slate-200 px-4">
            <Paper
                elevation={8}
                className="p-10 rounded-3xl max-w-md w-full backdrop-blur-sm bg-white/80 border border-white/30 shadow-lg"
            >
                <Typography variant="h4" fontWeight={700} className="text-center mb-6 text-slate-900">
                    Create Account
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box component="form" onSubmit={handleOnSubmit} className="flex flex-col gap-4">
                    <TextField label="Full Name" value={fullname} required onChange={(e) => setName(e.target.value)} fullWidth />
                    <TextField label="Email" type="email" value={email} required onChange={(e) => setEmail(e.target.value)} fullWidth />
                    <TextField label="Password" type="password" value={password} required onChange={(e) => setPassword(e.target.value)} fullWidth />
                    <TextField label="Contact Number" value={contact} required onChange={(e) => setContact(e.target.value)} fullWidth />
                    <TextField label="Website" value={website} required onChange={(e) => setWebsite(e.target.value)} fullWidth />
                    <InputLabel>Profile Image</InputLabel>
                    <Input
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setProfileImage(e.target.files[0])} fullWidth
                    />
                    <TextField label="Role" style={{ display: "none" }} value={role} hidden required disabled fullWidth />
                    <Button
                        variant="contained"
                        type="submit"
                        disabled={loading}
                        fullWidth
                        sx={{
                            backgroundColor: "#2563eb",
                            "&:hover": { backgroundColor: "#1e40af" },
                            py: 1.5,
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: 600,
                            borderRadius: 3,
                        }}
                    >
                        {loading ? "Creating..." : "Signup"}
                    </Button>
                </Box>

                <Typography className="text-sm mt-5 text-center text-slate-700">
                    Already have an account?{" "}
                    <Link to="/" className="text-blue-600 font-semibold hover:underline">
                        Login
                    </Link>
                </Typography>
            </Paper>
        </div>
    )
}
