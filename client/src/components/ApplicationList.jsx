import { useState } from 'react'
import './ApplicationList.css'

function ApplicationList({
  applications,
  loading,
  loadError,
  onUpdateApplication,
  onDeleteApplication,
}) {
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState(null)
  const [actionMessage, setActionMessage] = useState('')

  function startEditing(application) {
    setEditingId(application._id)
    setEditData({
      companyName: application.companyName,
      jobRole: application.jobRole,
      applicationDate: application.applicationDate.slice(0, 10),
      status: application.status,
      jobLink: application.jobLink || '',
    })
    setActionMessage('')
  }

  function handleEditChange(event) {
    const { name, value } = event.target

    setEditData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  async function handleEditSubmit(event) {
    event.preventDefault()

    try {
      await onUpdateApplication(editingId, editData)
      setEditingId(null)
      setEditData(null)
      setActionMessage('')
    } catch (error) {
      console.error('Error updating application:', error)
      setActionMessage('Could not update the application. Please try again.')
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this application?')) {
      return
    }

    try {
      await onDeleteApplication(id)
      setActionMessage('')
    } catch (error) {
      console.error('Error deleting application:', error)
      setActionMessage('Could not delete the application. Please try again.')
    }
  }

  function cancelEditing() {
    setEditingId(null)
    setEditData(null)
    setActionMessage('')
  }

  return (
    <section className="application-list">
      <h2 className="application-list__title">Applications</h2>

      {actionMessage && (
        <p className="application-list__message" role="alert">
          {actionMessage}
        </p>
      )}

      <div className="application-list__table-wrapper">
        <table className="application-list__table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Job Role</th>
              <th>Application Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5">Loading applications...</td>
              </tr>
            ) : loadError ? (
              <tr>
                <td colSpan="5">{loadError}</td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan="5">No applications yet.</td>
              </tr>
            ) : (
              applications.map((application) =>
                editingId === application._id ? (
                  <tr key={application._id}>
                    <td colSpan="5">
                      <form
                        className="application-edit-form"
                        onSubmit={handleEditSubmit}
                      >
                        <label className="application-edit-form__field">
                          Company Name
                          <input
                            name="companyName"
                            value={editData.companyName}
                            onChange={handleEditChange}
                            required
                          />
                        </label>

                        <label className="application-edit-form__field">
                          Job Role
                          <input
                            name="jobRole"
                            value={editData.jobRole}
                            onChange={handleEditChange}
                            required
                          />
                        </label>

                        <label className="application-edit-form__field">
                          Application Date
                          <input
                            type="date"
                            name="applicationDate"
                            value={editData.applicationDate}
                            onChange={handleEditChange}
                            required
                          />
                        </label>

                        <label className="application-edit-form__field">
                          Status
                          <select
                            name="status"
                            value={editData.status}
                            onChange={handleEditChange}
                            required
                          >
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </label>

                        <label className="application-edit-form__field">
                          Job Link (Optional)
                          <input
                            type="url"
                            name="jobLink"
                            value={editData.jobLink}
                            onChange={handleEditChange}
                          />
                        </label>

                        <div className="application-edit-form__actions">
                          <button
                            className="application-list__button application-list__button--save"
                            type="submit"
                          >
                            Save
                          </button>
                          <button
                            className="application-list__button"
                            type="button"
                            onClick={cancelEditing}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </td>
                  </tr>
                ) : (
                  <tr key={application._id}>
                    <td>{application.companyName}</td>
                    <td>{application.jobRole}</td>
                    <td>{application.applicationDate.slice(0, 10)}</td>
                    <td>{application.status}</td>
                    <td className="application-list__actions">
                      <button
                        className="application-list__button"
                        type="button"
                        onClick={() => startEditing(application)}
                      >
                        Edit
                      </button>
                      <button
                        className="application-list__button application-list__button--delete"
                        type="button"
                        onClick={() => handleDelete(application._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ApplicationList