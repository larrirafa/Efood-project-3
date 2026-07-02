const BASE_URL = 'https://api-ebac.vercel.app/api/efood'

/**
 * Busca a lista de restaurantes (com cardápio embutido) via AJAX.
 * @returns {Promise<Array>} lista de restaurantes
 */
export async function getRestaurantes() {
  const response = await fetch(`${BASE_URL}/restaurantes`)

  if (!response.ok) {
    throw new Error(`Erro ao buscar restaurantes: ${response.status}`)
  }

  return response.json()
}
