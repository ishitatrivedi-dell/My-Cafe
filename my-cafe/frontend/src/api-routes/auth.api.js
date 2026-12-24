import apiClient from './apiClient.js'

export async function registerUser({ name, email, password }) {
  const response = await apiClient.post('/auth/register', { name, email, password })
  return response.data.data
}

export async function loginUser({ email, password }) {
  const response = await apiClient.post('/auth/login', { email, password })
  return response.data.data
}

export async function getCurrentUser() {
  const response = await apiClient.get('/auth/me')
  return response.data.data.user
}

export function getAuthApiErrorMessage(error) {
  const data = error.response?.data
  if (data?.error?.details?.length) {
    return data.error.details.map((detail) => detail.message).join(' ')
  }
  return data?.error?.message ?? 'Could not complete the request. Please try again.'
}
