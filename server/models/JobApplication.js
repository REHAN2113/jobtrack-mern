
const mongoose = require('mongoose')

const jobApplicationSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    trim: true,
  },
  jobRole: {
    type: String,
    required: true,
    trim: true,
  },
  applicationDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
  },
  jobLink: {
    type: String,
    trim: true,
  },
})

module.exports = mongoose.model('JobApplication', jobApplicationSchema)
