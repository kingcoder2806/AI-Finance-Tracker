import axios from 'axios'

const BASE_URL = 'http://localhost:8000'

export const getExpenses = (params = {}) =>
  axios.get(`${BASE_URL}/expenses`, { params }).then((r) => r.data)

export const createExpense = (data) =>
  axios.post(`${BASE_URL}/expenses`, data).then((r) => r.data)

export const updateExpense = (id, data) =>
  axios.put(`${BASE_URL}/expenses/${id}`, data).then((r) => r.data)

export const deleteExpense = (id) =>
  axios.delete(`${BASE_URL}/expenses/${id}`).then((r) => r.data)
