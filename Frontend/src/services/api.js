import axios from 'axios'

// All requests go through the same small axios instance.
const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
})

export default api