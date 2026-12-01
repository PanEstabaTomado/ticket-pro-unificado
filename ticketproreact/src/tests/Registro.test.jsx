import { render, screen, fireEvent, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Registro from '../pages/Registro'
import { capitalizarNombre, calcularEdad } from '../utils/Usuarios'
import { registrarUsuario } from '../utils/Api'

// 1. Mock de react-router-dom usando Vitest
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

// 2. Mock de utilidades usando Vitest
vi.mock('../utils/Usuarios', () => ({
  capitalizarNombre: vi.fn((nombre) => nombre), // Retorna el mismo valor para simplificar
  calcularEdad: vi.fn(),
}))

// 3. Mock de la API (así los tests no necesitan el backend encendido)
vi.mock('../utils/Api', () => ({
  registrarUsuario: vi.fn(),
}))

describe('Componente Registro', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.alert = vi.fn()
    vi.useFakeTimers()
    registrarUsuario.mockResolvedValue({}) // Por defecto, el backend acepta el registro
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const renderConRouter = () => render(
    <BrowserRouter>
      <Registro />
    </BrowserRouter>
  )

  it('muestra error si el nombre está vacío', () => {
    renderConRouter()
    
    fireEvent.click(screen.getByText('Crear cuenta'))
    
    expect(screen.getByText('El nombre no puede estar vacío.')).toBeInTheDocument()
  })

  it('muestra error si la contraseña tiene menos de 8 caracteres', () => {
    renderConRouter()
    
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Juan' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '123' } })
    fireEvent.click(screen.getByText('Crear cuenta'))
    
    expect(screen.getByText('La contraseña debe tener 8 caracteres o más.')).toBeInTheDocument()
  })

  it('muestra error si las contraseñas no coinciden', () => {
    renderConRouter()
    
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Juan' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText('Confirmar Contraseña'), { target: { value: '87654321' } })
    fireEvent.click(screen.getByText('Crear cuenta'))
    
    expect(screen.getByText('Las contraseñas no coinciden.')).toBeInTheDocument()
  })

  it('muestra error en pantalla si el correo no es @gmail.com', () => {
    renderConRouter()
    
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Juan' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText('Confirmar Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), { target: { value: 'juan@hotmail.com' } })
    fireEvent.click(screen.getByText('Crear cuenta'))
    
    expect(screen.getByText('Correo electrónico inválido. Debe terminar en @gmail.com.')).toBeInTheDocument()
    expect(window.alert).not.toHaveBeenCalled()
  })

  it('muestra error si la fecha está vacía', () => {
    renderConRouter()
    
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Juan' } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText('Confirmar Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), { target: { value: 'juan@gmail.com' } })
    // No llenamos la fecha
    fireEvent.click(screen.getByText('Crear cuenta'))
    
    expect(screen.getByText('Debe ingresar una fecha de nacimiento.')).toBeInTheDocument()
  })

  // Completa el formulario y pulsa "Crear cuenta". Es async porque ahora se espera al backend.
  const completarYEnviar = async ({ nombre, correo, fecha }) => {
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: nombre } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText('Confirmar Contraseña'), { target: { value: '12345678' } })
    fireEvent.change(screen.getByLabelText(/Correo Electrónico/i), { target: { value: correo } })
    fireEvent.change(screen.getByLabelText(/Fecha de Nacimiento/i), { target: { value: fecha } })
    await act(async () => {
      fireEvent.click(screen.getByText('Crear cuenta'))
    })
  }

  it('muestra el error del backend si el nombre de usuario ya está en uso', async () => {
    capitalizarNombre.mockReturnValue('Juan')
    calcularEdad.mockReturnValue(25)
    registrarUsuario.mockRejectedValue(new Error('Ese nombre de usuario ya está en uso.'))
    renderConRouter()

    await completarYEnviar({ nombre: 'Juan', correo: 'juan@gmail.com', fecha: '2000-01-01' })

    expect(screen.getByText('Ese nombre de usuario ya está en uso.')).toBeInTheDocument()
    expect(mockNavigate).not.toHaveBeenCalled()
  })

  it('muestra un error si no se puede conectar con el servidor', async () => {
    capitalizarNombre.mockReturnValue('Juan')
    calcularEdad.mockReturnValue(25)
    registrarUsuario.mockRejectedValue(new Error('No se pudo conectar con el servidor.'))
    renderConRouter()

    await completarYEnviar({ nombre: 'Juan', correo: 'juan@gmail.com', fecha: '2000-01-01' })

    expect(screen.getByText('No se pudo conectar con el servidor.')).toBeInTheDocument()
  })

  it('bloquea el registro con error en pantalla si es menor de edad', async () => {
    capitalizarNombre.mockReturnValue('Pedro')
    calcularEdad.mockReturnValue(15) // Simulamos que tiene 15 años
    renderConRouter()

    await completarYEnviar({ nombre: 'Pedro', correo: 'pedro@gmail.com', fecha: '2010-01-01' })

    expect(screen.getByText('Usuarios menores de edad no pueden usar los servicios de esta página.')).toBeInTheDocument()
    expect(window.alert).not.toHaveBeenCalled()
    expect(registrarUsuario).not.toHaveBeenCalled()
  })

  it('registra al usuario en el backend y redirige', async () => {
    capitalizarNombre.mockReturnValue('Maria')
    calcularEdad.mockReturnValue(25) // Mayor de edad
    renderConRouter()

    await completarYEnviar({ nombre: 'Maria', correo: 'maria@gmail.com', fecha: '1998-01-01' })

    // Se envía al backend (la contraseña va como "contrasena", sin ñ)
    expect(registrarUsuario).toHaveBeenCalledWith({
      nombre: 'Maria',
      correo: 'maria@gmail.com',
      contrasena: '12345678',
      fechaNacimiento: '1998-01-01',
    })

    // Verificamos mensaje de éxito
    expect(screen.getByText('Cuenta creada correctamente. Redirigiendo...')).toBeInTheDocument()

    // Avanzamos el tiempo para disparar el setTimeout de 1200ms
    act(() => {
      vi.advanceTimersByTime(1200)
    })

    // Verificamos navegación
    expect(mockNavigate).toHaveBeenCalledWith('/login')
  })

  it('permite alternar la visibilidad de las contraseñas', () => {
    renderConRouter()
    
    const inputPass = screen.getByLabelText('Contraseña')
    const inputConf = screen.getByLabelText('Confirmar Contraseña')
    const checkboxMostrar = screen.getByLabelText('Mostrar contraseñas')

    // Estado inicial: oculto
    expect(inputPass).toHaveAttribute('type', 'password')
    expect(inputConf).toHaveAttribute('type', 'password')

    // Hacemos click en el checkbox
    fireEvent.click(checkboxMostrar)

    // Estado final: visible
    expect(inputPass).toHaveAttribute('type', 'text')
    expect(inputConf).toHaveAttribute('type', 'text')
  })
})