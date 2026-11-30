import axios from 'axios'

const baseURL =
  import.meta.env.VITE_API_URL ||
  'https://6b0d2fc5895470b8a15fbdfb.mockapi.io/api'

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default function ({ app }) {
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
}

export { api }