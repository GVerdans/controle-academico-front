const URL_LOGIN = 'https://controle-academico-api.onrender.com/api/auth/login';

const URL_CREATE_USER = 'https://controle-academico-api.onrender.com/api/users';

function getAuth() {
  return JSON.parse(localStorage.getItem('auth'));
}

export async function login(user, pswd) {
  const response = await fetch(URL_LOGIN, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username: user, password: pswd }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => response.statusText);
    throw new Error(`Falha no login: ${errorText}`);
  }

  const data = await response.json();
  const token = data.token;

  if (!token) {
    throw new Error('JWT não retornado pela API');
  }

  localStorage.setItem(
    'auth',
    JSON.stringify({
      token,
      user: {
        username: user,
      },
    }),
  );
  return data;
}

// Criar o metodo de criar user
export async function CriarUsuarioService(name, username, password) {
  const response = await fetch(URL_CREATE_USER, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: name,
      username: username,
      password: password,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText);
  }

  return await response.json();
}

export function getToken() {
  return getAuth()?.token || null;
}

export function getUsername() {
  return getAuth()?.user?.username;
}

export function getAuthHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export function logoutService() {
  localStorage.removeItem('auth');
}
