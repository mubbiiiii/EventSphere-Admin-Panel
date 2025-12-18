const mongoose = require('mongoose');

const hallSchema = new mongoose.Schema(
  {
    event: { type: String, required: true },
    hall: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('halls', hallSchema);
