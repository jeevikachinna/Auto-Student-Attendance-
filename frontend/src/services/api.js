import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const loginAPI     = (data) => api.post('/auth/login', data)
export const registerAPI  = (data) => api.post('/auth/register', data)
export const getStudents  = ()     => api.get('/students')
export const addStudent   = (data) => api.post('/students', data)
export const deleteStudent= (id)   => api.delete(`/students/${id}`)
export const markAttendance      = (data) => api.post('/attendance/mark', data)
export const getStudentAttendance= (id)   => api.get(`/attendance/student/${id}`)
export const getTodayAttendance  = ()     => api.get('/attendance/today')
export const getSummary          = ()     => api.get('/analytics/summary')
export const getStudentAnalytics = (id)   => api.get(`/analytics/student/${id}`)

export default api
