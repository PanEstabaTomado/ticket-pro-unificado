import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { fetchEventoPorId } from '../data/Eventos'
import { useCarrito } from '../context/CarritoContext'
import ResenasEvento from '../components/ResenasEvento'
import { eventoFinalizado } from '../utils/Fechas'
import { useSesion } from '../utils/Sesion'
import AvisoSesion from '../components/AvisoSesion'
import ImagenEvento from '../components/ImagenEvento'


function Evento() {
  // 1. Todos los hooks van primero, siempre
  const { id } = useParams()
  const { agregar } = useCarrito()
  const sesion = useSesion()
  const [evento, setEvento] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [mostrarAviso, setMostrarAviso] = useState(false)
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' })
  const [cantidad, setCantidad] = useState(0)
  const [seccionId, setSeccionId] = useState(null)

  // 2. Obtener el evento desde el backend por ID
  useEffect(() => {
    let activo = true
    setCargando(true)
    fetchEventoPorId(id)
      .then((data) => {
        if (activo && data) {
          setEvento(data)
        }
      })
      .catch(() => {
        if (activo) {
          setEvento(null)
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false)
        }
      })

    return () => {
      activo = false
    }
  }, [id])

  if (cargando) {
    return <p>Cargando evento...</p>
  }

  // 3. Si no existe, se muestra un mensaje y se detiene aquí
  if (!evento) {
    return <p>Evento no encontrado</p>
  }

  // 4. Valores calculados (no necesitan su propio estado)
  const seccion = evento.secciones.find((s) => s.id === seccionId) ?? evento.secciones[0]
  const total = cantidad * seccion.precioSeccion
  const finalizado = eventoFinalizado(evento)

  // 5. Funciones de los botones
  const sumar = () => {
    setCantidad(cantidad + 1)
    setMensaje({ texto: '', tipo: '' })
  }

  const restar = () => {
    if (cantidad > 0) {
      setCantidad(cantidad - 1)
    }
  }

  const comprar = () => {
    // Sin sesión no se puede comprar: se muestra la tarjeta de aviso.
    if (!sesion) {
      setMostrarAviso(true)
      return
    }

    if (cantidad === 0) {
      setMensaje({ texto: 'Debes seleccionar al menos 1 entrada.', tipo: 'error' })
      return
    }

    agregar({
      idEvento: evento.id,
      idSeccion: seccion.id,
      tituloEvento: evento.titulo,
      nombreSeccion: seccion.nombre,
      precioUnitario: seccion.precioSeccion,
      cantidad: cantidad,
      subtotal: total
    })

    alert('Se agregaron exitosamente las entradas al carrito.')
  }

  // 6. Lo que se muestra en pantalla
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>{evento.titulo}</h1>
        </div>
        <div className="imagen-portada">
          <ImagenEvento evento={evento} />
        </div>
      </section>

      <section className="seccion-evento">
        <div id="evento-datos">
          <p className="titulo">{evento.titulo}</p>
          <p className="tipo">{evento.tipo}</p>
          <p className="fecha">{evento.fecha}</p>
          <p className="hora">{evento.hora}</p>
          <p className="lugar">{evento.lugar}</p>
          <p className="direccion">{evento.direccion}</p>
          <p className="precio">{evento.precio}</p>
          <p className="categoria">{evento.categoria}</p>
          <p className="duracion">{evento.duracion}</p>
          <p className="edadMinima">{evento.edadMinima}</p>
          <p className="estado">{evento.estado}</p>
          <p className="organizador">{evento.organizador}</p>
          <p className="descripcion">{evento.descripcion}</p>
        </div>
      </section>

      <section className="secciones-evento">
        <div className="opciones-compra">
          <label>Selecciona tu ubicación:</label>
          <ul className="lista-secciones">
            {evento.secciones.map((s) => (
              <li
                key={s.id}
                className={s.id === seccion.id ? 'seccion seleccionada' : 'seccion'}
                onClick={() => setSeccionId(s.id)}
              >
                <h3>{s.nombre}</h3>
                <p>Precio: ${s.precioSeccion.toLocaleString('es-CL')}</p>
                <p>Capacidad: {s.capacidad}</p>
              </li>
            ))}
          </ul>

          <div className="selector-cantidad">
            <button onClick={restar}>-</button>
            <span>{cantidad}</span>
            <button onClick={sumar}>+</button>
          </div>

          <div>
            <p>Total: <strong>$ {total.toLocaleString('es-CL')}</strong></p>
            <button className="btn-primario" onClick={comprar}>Añadir al Carrito</button>
            {mensaje.texto && (
              <p role="alert" className={mensaje.tipo === 'ok' ? 'mensaje-ok' : 'mensaje-error'}>{mensaje.texto}</p>
            )}
          </div>
        </div>
      </section>

      <ResenasEvento evento={evento} finalizado={finalizado} />

      {mostrarAviso && <AvisoSesion onCerrar={() => setMostrarAviso(false)} />}
    </main>
  )
}

export default Evento