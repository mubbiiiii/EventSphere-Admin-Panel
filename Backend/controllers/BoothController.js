const Booth = require("../models/Booth");

exports.addBooth = async (req, res) => {
  try {
    const { event, hall, name, description } = req.body;

    if (!event || !hall || !name || !description) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const newBooth = new Booth({
      event,
      hall,
      name,
      description,
    });

    const savedBooth = await newBooth.save();

    res.status(201).json({
      success: true,
      message: "Booth added successfully",
      data: savedBooth,
    });
  } catch (error) {
    console.error("Error adding booth:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getAllBooths = async (req, res) => {
  try {
    const booths = await Booth.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: booths,
    });
  } catch (error) {
    console.error("Error fetching booths:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch booths",
      error: error.message,
    });
  }
};

exports.getSingleBooth = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) {
      return res.status(404).json({
        success: false,
        message: "Booth not found",
      });
    }

    res.status(200).json({
      success: true,
      data: booth,
    });
  } catch (error) {
    console.error("Error fetching booth:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch booth",
      error: error.message,
    });
  }
};

exports.updateBooth = async (req, res) => {
  try {
    const updatedBooth = await Booth.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updatedBooth) {
      return res.status(404).json({
        success: false,
        message: "Booth not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booth updated successfully",
      data: updatedBooth,
    });
  } catch (error) {
    console.error("Error updating booth:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update booth",
      error: error.message,
    });
  }
};

exports.deleteBooth = async (req, res) => {
  try {
    const deleted = await Booth.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Booth not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booth deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting booth:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete booth",
      error: error.message,
    });
  }
};
