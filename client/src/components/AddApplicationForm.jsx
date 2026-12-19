import { useState } from 'react'
import './AddApplicationForm.css'

const emptyForm = {
  companyName: '',
  jobRole: '',
  applicationDate: '',
  status: '',
  jobLink: '',
}

function AddApplicationForm({ addApplication }) {
  const [formData, setFormData] = useState({ ...emptyForm })
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
    setMessage('')
    setMessageType('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!formData.companyName.trim() || !formData.jobRole.trim()) {
      setMessage('Please enter valid details.')
      setMessageType('error')
      return
    }

    try {
      await addApplication(formData)
      setFormData({ ...emptyForm })
      setMessage('Application added successfully!')
      setMessageType('success')
    } catch (error) {
      console.error('Error adding application:', error)
      setMessage('Could not add the application. Please try again.')
      setMessageType('error')
    }
  }

  return (
    <section className="add-application">
      <h2 className="add-application__title">Add Application</h2>

      <form className="application-form" onSubmit={handleSubmit}>
        <div className="application-form__field">
          <label htmlFor="companyName">Company Name</label>
          <input
            id="companyName"
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label htmlFor="jobRole">Job Role</label>
          <input
            id="jobRole"
            type="text"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label htmlFor="applicationDate">Application Date</label>
          <input
            id="applicationDate"
            type="date"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="application-form__field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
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
          <label htmlFor="jobLink">Job Link (Optional)</label>
          <input
            id="jobLink"
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
          />
        </div>

        <button className="application-form__button" type="submit">
          Add Application
        </button>

        {message && (
          <p
            className={`application-form__message application-form__message--${messageType}`}
            role={messageType === 'error' ? 'alert' : 'status'}
          >
            {message}
          </p>
        )}
      </form>
    </section>
  )
}

export default AddApplicationForm