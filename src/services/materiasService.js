// Lista as Matérias
import { getAuthHeaders } from './authService';
const BASE_URL = 'https://controle-academico-api.onrender.com/api/materias';

export async function ListAllMaterias() {
  const response = await fetch(BASE_URL, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error(
      `Falha ao buscar matérias: ${response.status} ${response.statusText}`,
    );
  }
  return response.json();
}

export async function CreateMateria(data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(
      `Erro ao Criar Matérias, ${response.statusText}, ${response.status}`,
    );
  }

  return response.json();
}

export async function MatricularMateriaService(id_materia) {
  const URL_MATRICULA =
    'https://controle-academico-api.onrender.com/api/users-materias/enroll';

  const response = await fetch(URL_MATRICULA, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ id_materia }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }

  return response.json();
}
