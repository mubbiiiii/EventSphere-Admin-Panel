const Hall = require('../models/Hall');

exports.addHallAssignment = async (req, res) => {
  try {
    const { event, hall } = req.body;

    if (!event || !hall) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const existing = await Hall.findOne({ hall });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Hall already assigned' });
    }

    const newHall = new Hall({ event, hall });
    await newHall.save();

    res.status(201).json({
      success: true,
      message: 'Hall assigned successfully',
      data: newHall
    });
  } catch (error) {
    console.error('Error assigning hall:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getHallsByEvent = async (req, res) => {
  const { event } = req.query;

  if (!event) {
    return res.status(400).json({ success: false, message: 'Event name is required.' });
  }

  try {
    const halls = await Hall.find({ event });

    if (halls.length === 0) {
      return res.status(404).json({ success: false, message: `No halls found for event: ${event}` });
    }

    res.json({ success: true, data: halls });
  } catch (error) {
    console.error('Error fetching halls:', error);
    res.status(500).json({ success: false, message: 'Server error while fetching halls' });
  }
};

exports.getAllHalls = async (req, res) => {
  try {
    const halls = await Hall.find().sort({ createdAt: -1 });
    res.json({ success: true, data: halls });
  } catch (error) {
    console.error('Error fetching halls:', error);
    res.status(500).json({ success: false, message: 'Error fetching halls' });
  }
};

exports.updateHall = async (req, res) => {
  try {
    const { hall, event } = req.body;
    const updated = await Hall.findByIdAndUpdate(
      req.params.id,
      { hall, event },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Hall not found' });
    }

    res.json({ success: true, message: 'Hall updated successfully', updated });
  } catch (error) {
    console.error('Error updating hall:', error);
    res.status(500).json({ success: false, message: 'Server error updating hall' });
  }
};

exports.deleteHall = async (req, res) => {
  try {
    const deleted = await Hall.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Hall not found' });
    }

    res.json({ success: true, message: 'Hall deleted successfully' });
  } catch (error) {
    console.error('Error deleting hall:', error);
    res.status(500).json({ success: false, message: 'Server error deleting hall' });
  }
};

exports.approveHall = async (req, res) => {
  try {
    const approved = await Hall.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      { new: true }
    );

    if (!approved) {
      return res.status(404).json({ success: false, message: 'Hall not found' });
    }

    res.json({ success: true, message: 'Hall approved successfully', approved });
  } catch (error) {
    console.error('Error approving hall:', error);
    res.status(500).json({ success: false, message: 'Server error approving hall' });
  }
};
