import apiClient from './apiClient.js'

export async function getCuisines(config = {}) {
  const response = await apiClient.get('/menu/cuisines', config)
  return response.data.data.cuisines
}

export async function getCuisine(slug, config = {}) {
  const response = await apiClient.get(`/menu/cuisines/${encodeURIComponent(slug)}`, config)
  return response.data.data.cuisine
}

export async function getSubCuisine(slug, config = {}) {
  const response = await apiClient.get(`/menu/sub-cuisines/${encodeURIComponent(slug)}`, config)
  return response.data.data.subCuisine
}

export async function getSubCuisineItems(slug, mealPeriod, config = {}) {
  const response = await apiClient.get(
    `/menu/sub-cuisines/${encodeURIComponent(slug)}/items`,
    {
      ...config,
      params: {
        ...(mealPeriod ? { mealPeriod } : {}),
        ...(config.params?.category ? { category: config.params.category } : {}),
      },
    },
  )
  return response.data.data.items
}

export async function getMenuItem(id, config = {}) {
  const response = await apiClient.get(`/menu/items/${encodeURIComponent(id)}`, config)
  return response.data.data.item
}

export function getMenuApiErrorMessage(error) {
  return error.response?.data?.error?.message
    ?? 'Could not load the menu. Please check your connection and try again.'
}
