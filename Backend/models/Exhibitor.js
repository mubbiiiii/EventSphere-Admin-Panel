const mongoose = require("mongoose");

const exhibitorSchema = new mongoose.Schema({
  name: String,
  email: String,
  approved: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Exhibitor", exhibitorSchema);
