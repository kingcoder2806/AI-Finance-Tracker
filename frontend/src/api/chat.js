import axios from 'axios'

const BASE_URL = 'http://localhost:8000'

export const sendMessage = (message) =>
  axios.post(`${BASE_URL}/chat`, { message }).then((r) => r.data.response)
