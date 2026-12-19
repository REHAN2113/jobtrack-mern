
const express = require('express')
const JobApplication = require('../models/JobApplication')

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const application = new JobApplication(req.body)

    const savedApplication = await application.save()

    res.status(201).json(savedApplication)

  } catch (error) {
    console.log(error.message)
    res.status(500).json({ message: 'Failed to add application' })
  }
})

router.get('/', async (req, res) => {
  try {
    const applications = await JobApplication.find()

    res.status(200).json(applications)

  } catch (error) {
    console.error('Failed to fetch applications:', error)
    res.status(500).json({ message: 'Failed to fetch applications' })
  }
})


router.put('/:id', async (req, res) => {
  try {
    const updatedApplication = await JobApplication.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updatedApplication) {
      return res.status(404).json({
        message: 'Application not found'
      })
    }

    res.status(200).json(updatedApplication)

  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      message: 'Failed to update application'
    })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const deletedApplication = await JobApplication.findByIdAndDelete(
      req.params.id
    )

    if (!deletedApplication) {
      return res.status(404).json({
        message: 'Application not found'
      })
    }

    res.status(200).json({
      message: 'Application deleted successfully'
    })

  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      message: 'Failed to delete application'
    })
  }
})

module.exports = router
