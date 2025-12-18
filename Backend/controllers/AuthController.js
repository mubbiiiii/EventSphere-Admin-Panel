const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const ApprovalRequest = require('../models/ApprovalRequest')

const saltRounds = 10

function generateToken(user) {
  return jwt.sign(
    { id: user._id, name: user.fullname, email: user.email },
    process.env.JWT_SECRET || 'your_secret_key',
    { expiresIn: '1h' }
  )
}

exports.register = async (req, res) => {
  try {
    const { password, role, fullname, email, contact, website } = req.body
    if (!password || !role || !fullname || !email || !contact)
      return res.status(400).json({ message: 'Missing required fields' })

    const exists = await User.findOne({ email })
    if (exists) return res.status(409).json({ message: 'Email already exists' })

    const hashed = await bcrypt.hash(password, saltRounds)

    const user = new User({
      fullname,
      email,
      password: hashed,
      contact,
      website,
      role,
      status: role === 'exhibitor' ? 'pending' : 'approve',
      profileImage: req.file ? req.file.filename : undefined
    })

    const saved = await user.save()

    if (role === 'exhibitor') {
      await ApprovalRequest.create({
        userId: saved._id,
        email: saved.email,
        role: saved.role
      })
    }

    res.status(201).json({ message: 'Registered' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: "Missing credentials" })

    if (email === "admin@gmail.com" && password === "admin123") {
      const token = jwt.sign(
        { id: "admin", name: "Admin", email, role: "admin", profileImage: "default-user.png" },
        process.env.JWT_SECRET || "your_secret_key",
        { expiresIn: "1h" }
      )
      return res.json({ token, role: "admin", name: "Admin", profileImage: "default-user.png" })
    }

    const user = await User.findOne({ email })
    if (!user) return res.status(401).json({ message: "Invalid credentials" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ message: "Invalid credentials" })

    if (user.status === "disable") return res.status(403).json({ message: "Account disabled" })

    if (user.role === "exhibitor" && user.status !== "approved") {
      const exists = await ApprovalRequest.findOne({ userId: user._id })
      if (!exists) {
        await ApprovalRequest.create({ userId: user._id, email: user.email, role: user.role })
      }
      return res.status(403).json({
        message: "Pending approval",
        requestPage: "/request-approval"
      })
    }

    const token = jwt.sign(
      {
        id: user._id,
        name: user.fullname,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage || "default-user.png"
      },
      process.env.JWT_SECRET || "your_secret_key",
      { expiresIn: "1h" }
    )



    res.json({
      token,
      role: user.role,
      name: user.fullname,
      profileImage: user.profileImage || "default-user.png"
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


exports.fetchUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'attendee' }).select('-password')
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.fetchExhibitors = async (req, res) => {
  try {
    const exhibitors = await User.find({ role: 'exhibitor' }).select('-password')
    res.json(exhibitors)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getApprovalRequests = async (req, res) => {
  try {
    const requests = await ApprovalRequest.find({ status: 'pending' })
    res.json(requests)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.approveUser = async (req, res) => {
  try {
    const id = req.params.id
    await User.updateOne({ _id: id }, { status: 'approved' })
    await ApprovalRequest.updateMany({ userId: id }, { status: 'approved' })
    res.json({ message: 'User approved' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.disableUser = async (req, res) => {
  try {
    const id = req.params.id
    await User.updateOne({ _id: id }, { status: 'disable' })
    await ApprovalRequest.updateMany({ userId: id }, { status: 'rejected' })
    res.json({ message: 'User disabled' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id
    await User.findByIdAndDelete(id)
    await ApprovalRequest.deleteMany({ userId: id })
    res.json({ message: 'User deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.editUser = async (req, res) => {
  try {
    const id = req.params.id
    const { fullname, email, contact } = req.body
    const user = await User.findByIdAndUpdate(id, { fullname, email, contact }, { new: true }).select('-password')
    if (!user) return res.status(404).json({ message: 'Not found' })
    res.json({ message: 'Updated', user })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


exports.getPendingUsers = async (req, res) => {
  try {
    const users = await User.find({ status: 'pending' }).select('-password')
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getApprovedUsers = async (req, res) => {
  try {
    const users = await User.find({ status: 'approve' }).select('-password')
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}