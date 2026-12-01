const URL_USUARIOS = import.meta.env.VITE_API_USUARIOS
const URL_AUTH = import.meta.env.VITE_API_AUTH

async function pedir(url, { headers, ...resto } = {}) {
  let res
  try {
    res = await fetch(url, {
      ...resto,
      headers: { 'Content-Type': 'application/json', ...headers },
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor.')
  }
  const datos = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new Error(datos?.mensaje ?? 'Ocurrió un error inesperado.')
  return datos
}

export const registrarUsuario = (usuario) =>
  pedir(`${URL_USUARIOS}/api/ticketpro/usuarios`, { method: 'POST', body: JSON.stringify(usuario) })

export const iniciarSesion = (correo, contrasena) =>
  pedir(`${URL_AUTH}/api/ticketpro/auth/login`, { method: 'POST', body: JSON.stringify({ correo, contrasena }) })

export const renovarSesion = (refreshToken) =>
  pedir(`${URL_AUTH}/api/ticketpro/auth/refresh`, { method: 'POST', body: JSON.stringify({ refreshToken }) })