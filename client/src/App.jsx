import { useEffect, useState } from 'react'
import {
  getApplications,
  addApplication as addApplicationAPI,
  updateApplication as updateApplicationAPI,
  deleteApplication as deleteApplicationAPI,
} from './services/api'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddApplicationForm from './components/AddApplicationForm'
import ApplicationList from './components/ApplicationList'
import './App.css'

function App() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    getApplications()
      .then((response) => {
        setApplications(response.data)
      })
      .catch((error) => {
        console.error('Error fetching applications:', error)
        setLoadError('Could not load applications. Check that the backend is running.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  async function addApplication(data) {
    const response = await addApplicationAPI(data)
    setApplications((current) => [response.data, ...current])
    setLoadError('')
  }

  async function saveApplication(id, data) {
    const response = await updateApplicationAPI(id, data)

    setApplications((current) =>
      current.map((application) =>
        application._id === id ? response.data : application
      )
    )
    setLoadError('')
  }

  async function removeApplication(id) {
    await deleteApplicationAPI(id)

    setApplications((current) =>
      current.filter((application) => application._id !== id)
    )
    setLoadError('')
  }

  return (
    <>
      <Navbar />

      <Dashboard applications={applications} />

      <AddApplicationForm addApplication={addApplication} />

      <ApplicationList
        applications={applications}
        loading={loading}
        loadError={loadError}
        onUpdateApplication={saveApplication}
        onDeleteApplication={removeApplication}
      />
    </>
  )
}

export default App