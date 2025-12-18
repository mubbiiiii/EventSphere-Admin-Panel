import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import { Box, Button, TextField, Typography, Paper, Alert } from "@mui/material"

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password })
      if (res?.data?.token) {
        localStorage.setItem("token", res.data.token)
        navigate("/Dashboard")
      } else {
        setError("Invalid credentials")
      }
    } catch (err) {
      if (err?.response?.data?.requestApproval) {
        setError("Your account is not approved yet. Approval requested automatically.")
        return
      }
      setError(err?.response?.data?.message || "Login failed")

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
          Login
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label="Email"
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            variant="outlined"
          />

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
            {loading ? "Logging in..." : "Login"}
          </Button>
        </Box>

        <Typography className="text-sm mt-5 text-center text-slate-700">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold hover:underline">
            Create one
          </Link>
        </Typography>
      </Paper>
    </div>
  )
}
