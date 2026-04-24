const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  teacher: {
    type: String,
    required: true
  },
  day: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  room: {
    type: String,
    required: true
  },
  semester: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);