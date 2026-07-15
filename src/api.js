import axios from 'axios'
const REQRES_API_KEY = 'free_user_3GV9cd8qlY35ix6XRzdeNbvjB5b'

const api = axios.create({
  baseURL: 'https://reqres.in/api',
  headers: {
    'x-api-key': REQRES_API_KEY
  }
})

export default api
