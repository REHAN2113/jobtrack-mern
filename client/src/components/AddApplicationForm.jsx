import { useState } from 'react'
import './AddApplicationForm.css'

function AddApplicationForm({ addApplication }) {

  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    applicationDate: '',
    status: '',
    jobLink: ''
  })

  const [message, setMessage] = useState('')

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })

    setMessage('')
  }

  function handleSubmit(e) {

    e.preventDefault()

    if (!formData.companyName.trim() ||
        !formData.jobRole.trim()) {
      setMessage('Please enter valid details.')
      return
    }

    addApplication(formData)

    setFormData({
      companyName: '',
      jobRole: '',
      applicationDate: '',
      status: '',
      jobLink: ''
    })

    setMessage('Application added successfully!')
  }

  return (
    <section className="add-application">

      <h2 className="add-application__title">
        Add Application
      </h2>

      <form
        className="application-form"
        onSubmit={handleSubmit}
      >

        <div className="application-form__field">
          <label>Company Name</label>

          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label>Job Role</label>

          <input
            type="text"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label>Application Date</label>

          <input
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label>Status</label>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="application-form__field">
          <label>Job Link (Optional)</label>

          <input
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
          />
        </div>

        <button
          className="application-form__button"
          type="submit"
        >
          Add Application
        </button>

        <p className="application-form__message">
          {message}
        </p>

      </form>

    </section>
  )
}

export default AddApplicationForm