import { useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddApplicationForm from './components/AddApplicationForm'
import ApplicationList from './components/ApplicationList'
import './App.css'

function App() {

  const [applications, setApplications] = useState([])

  function addApplication(data) {

    const newApplication = {
      ...data,
      id: Date.now()
    }

    setApplications([newApplication, ...applications])
  }

  return (
    <>
      <Navbar />

      <Dashboard applications={applications} />

      <AddApplicationForm
        addApplication={addApplication}
      />

      <ApplicationList applications={applications} />
    </>
  )
}

export default App