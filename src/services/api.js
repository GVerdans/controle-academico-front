const BASE_URL = 'https://controle-academico-api.onrender.com/api';

export async function FetchAllMaterias() {
  try {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
      throw new Error(
        `Erro ao buscar matérias: ${response.status} ${response.statusText}`,
      );
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar matérias:', error);
    throw error;
  }
}
