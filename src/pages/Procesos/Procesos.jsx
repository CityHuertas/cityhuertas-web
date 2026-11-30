import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Droplets, RotateCw, Scissors, Shovel, Sprout, Truck } from 'lucide-react'

import Portada from '../../components/Portada/Portada'
import procesosCH from '../../data/procesosCH'
import { enlaceA } from '../../hooks/useRuta'
import './Procesos.css'

// Un ícono por fase, en el mismo orden que src/data/procesosCH.js.
const iconos = [Shovel, Sprout, Droplets, Scissors, Truck]

// Posición de cada fase en la rueda (en %), empezando arriba y en el sentido del reloj.
function posicion(indice, total) {
  const angulo = -Math.PI / 2 + (indice * 2 * Math.PI) / total
  return {
    left: `${50 + 40 * Math.cos(angulo)}%`,
    top: `${50 + 40 * Math.sin(angulo)}%`,
  }
}

function Procesos() {
  const [activa, setActiva] = useState(0)
  const botones = useRef([])
  const total = procesosCH.length
  const fase = procesosCH[activa]
  const IconoFase = iconos[activa] ?? Sprout

  const ir = (indice, enfocar = false) => {
    const siguiente = (indice + total) % total
    setActiva(siguiente)
    if (enfocar) botones.current[siguiente]?.focus()
  }

  // Flechas del teclado para moverse entre fases (patrón de pestañas accesibles).
  const alTeclado = (evento) => {
    if (evento.key === 'ArrowRight' || evento.key === 'ArrowDown') {
      evento.preventDefault()
      ir(activa + 1, true)
    } else if (evento.key === 'ArrowLeft' || evento.key === 'ArrowUp') {
      evento.preventDefault()
      ir(activa - 1, true)
    }
  }

  return (
    <>
      <Portada
        idTitulo="titulo-procesos"
        antetitulo="Del suelo a la cocina"
        titulo="Procesos"
        descripcion="Así trabajamos con los huerteros y huerteras en cada ciclo: desde preparar el suelo hasta entregar las hojas frescas en la cocina."
      />

      <section className="procesos" aria-label="Fases del ciclo productivo">
        <div className="ciclo">
          <div className="rueda">
            <span className="rueda__aro" aria-hidden="true" />

            <div className="rueda__centro" aria-hidden="true">
              <RotateCw size={30} strokeWidth={1.8} />
              <strong>Ciclo agroecológico</strong>
              <span>{total} pasos que se repiten en cada ciclo</span>
            </div>

            <div role="tablist" aria-label="Fases del ciclo" onKeyDown={alTeclado}>
              {procesosCH.map(({ fase: nombre }, indice) => {
                const Icono = iconos[indice] ?? Sprout
                const seleccionada = indice === activa

                return (
                  <button
                    key={nombre}
                    ref={(elemento) => {
                      botones.current[indice] = elemento
                    }}
                    type="button"
                    role="tab"
                    id={`fase-tab-${indice}`}
                    aria-selected={seleccionada}
                    aria-controls="fase-panel"
                    tabIndex={seleccionada ? 0 : -1}
                    className={`rueda__nodo${seleccionada ? ' rueda__nodo--activa' : ''}`}
                    style={posicion(indice, total)}
                    onClick={() => ir(indice)}
                  >
                    <Icono size={26} strokeWidth={1.8} aria-hidden="true" />
                    <span>{nombre.split(' ')[0]}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            key={activa}
            className="ciclo__detalle"
            role="tabpanel"
            id="fase-panel"
            aria-labelledby={`fase-tab-${activa}`}
          >
            <p className="ciclo__paso">
              Paso {activa + 1} de {total}
            </p>
            <h2>
              <IconoFase size={30} strokeWidth={1.8} aria-hidden="true" />
              {fase.fase}
            </h2>
            <p className="ciclo__resumen">{fase.resumen}</p>

            <ol className="ciclo__actividades">
              {fase.actividades.map((actividad) => (
                <li key={actividad}>{actividad}</li>
              ))}
            </ol>

            <div className="ciclo__navegacion">
              <button type="button" className="boton boton--borde" onClick={() => ir(activa - 1)}>
                <ChevronLeft size={18} aria-hidden="true" />
                {procesosCH[(activa - 1 + total) % total].fase.split(' ')[0]}
              </button>
              <button type="button" className="boton" onClick={() => ir(activa + 1)}>
                {procesosCH[(activa + 1) % total].fase.split(' ')[0]}
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="procesos__cierre">
          <p>
            Todo este ciclo se guía por los 10 elementos de la agroecología de la FAO.
          </p>
          <a
            className="boton boton--borde"
            href={`${enlaceA('agroecologia')}?seccion=principios`}
          >
            Ver los 10 elementos
          </a>
        </div>
      </section>
    </>
  )
}

export default Procesos
