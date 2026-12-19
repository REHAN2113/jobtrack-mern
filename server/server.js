require('dotenv').config()

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const applicationRoutes = require('./routes/Routes')
const app = express()
app.use(express.json())
app.use('/api/applications', applicationRoutes)
app.use(cors())


app.get('/', (req, res) => {
  res.send('JobTrack Backend is Running!')
})

app.get('/', (req, res) => {
  res.send('JobTrack Backend is Running!')
})
const PORT = process.env.PORT || 5000

async function startServer() {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()