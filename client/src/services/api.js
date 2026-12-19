
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api/applications'
})

export const getApplications = () => API.get('/')

export const addApplication = (data) => API.post('/', data)

export const updateApplication = (id, data) =>
  API.put(`/${id}`, data)

export const deleteApplication = (id) =>
  API.delete(`/${id}`)
