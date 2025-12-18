const Exhibitor = require('../models/Exhibitor');

const fetchApproveExhibitor = async (req, res) => {
  try {
    const exhibitors = await Exhibitor.find({ approved: true });
    res.json(exhibitors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const approveUser = async (req, res) => {
  try {
    const exhibitor = await Exhibitor.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );
    res.json(exhibitor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    await Exhibitor.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const editUser = async (req, res) => {
  try {
    const exhibitor = await Exhibitor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(exhibitor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  fetchApproveExhibitor,
  approveUser,
  deleteUser,
  editUser,
};
