const mongoose = require('mongoose');

const BoothSchema = new mongoose.Schema({
  event: { 
    type: String, 
    ref: 'Event',  
    required: true 
  },
  hall: { 
    type: String, 
    ref: 'Hall',
    required: true 
  },
  name: { 
    type: String, 
    required: true, 
    trim: true, 
  },
  description: { 
    type: String, 
    required: true, 
    trim: true,
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

const Booth = mongoose.model('Booth', BoothSchema);

module.exports = Booth;
