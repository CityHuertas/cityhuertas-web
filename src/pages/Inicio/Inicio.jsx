import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  ChefHat,
  HeartHandshake,
  Leaf,
  MapPin,
  Recycle,
  Ruler,
  Scale,
  ShoppingBasket,
  Sprout,
  Trophy,
  Truck,
} from 'lucide-react'

import { enlaceA } from '../../hooks/useRuta'
import './Inicio.css'

const secciones = [
  {
    id: 'agroecologia',
    titulo: 'Agroecología',
    texto: 'Qué es, sus cuatro dimensiones y cómo se vive en una finca.',
    Icono: Leaf,
    color: 'verde',
  },
  {
    id: 'plantas',
    titulo: 'Plantas',
    texto: 'Fichas interactivas: mira cómo cambian el color, el sabor y la textura de cada planta mientras crece.',
    Icono: Sprout,
    color: 'morado',
  },
  {
    id: 'recursos',
    titulo: 'Trivia',
    texto: 'Preguntas contra el reloj, puntos por racha y una tabla con los mejores puntajes.',
    Icono: Trophy,
    color: 'hoja',
  },
]

// El reto que resuelve CityHuertas y su historia (texto entregado por CityHuertas).
const limitaciones = [
  { texto: 'Volúmenes variables', Icono: Scale },
  { texto: 'Dificultad para sostener la producción en el tiempo', Icono: CalendarClock },
  { texto: 'Baja estandarización', Icono: Ruler },
  { texto: 'Logística dispersa', Icono: Truck },
]

const pilares = [
  { texto: 'Productos KM 0', Icono: MapPin },
  { texto: 'Trabajo con población vulnerable urbana y periurbana', Icono: HeartHandshake },
  { texto: 'Agricultura regenerativa', Icono: Recycle },
  { texto: 'Portafolio diferencial de especies', Icono: Sprout },
]

const FOTO_PORTADA = `${import.meta.env.BASE_URL}imagenes/mizuna/planta-florida.webp`

// Encabezado del Inicio: fondo verde que continúa el menú, con la Mizuna en floración.
function PortadaInicio() {
  return (
    <section className="portada-inicio" aria-labelledby="titulo-inicio">
      <div className="portada-inicio__contenido">
        <div className="portada-inicio__texto">
          <p className="portada-inicio__antetitulo">Agroecología urbana</p>
          <h1 id="titulo-inicio">
            Conoce el alimento <span>desde su origen</span>
          </h1>
          <p className="portada-inicio__descripcion">
            Descubre cómo se cultiva lo que comes, quién lo cultiva y por qué la
            agroecología cuida la tierra, el agua y a las personas.
          </p>
          <div className="portada-inicio__acciones">
            <a className="boton boton--lima" href={enlaceA('plantas')}>
              Ver las plantas <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="boton boton--vidrio" href={enlaceA('agroecologia')}>
              Conocer la agroecología
            </a>
          </div>
        </div>

        <div className="portada-inicio__visual">
          <span className="portada-inicio__halo" aria-hidden="true" />
          <img
            className="portada-inicio__planta"
            src={FOTO_PORTADA}
            alt="Mizuna morada en floración, vista desde arriba"
            width="920"
            height="690"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

function Inicio() {
  return (
    <>
      <PortadaInicio />

      {/* El reto y la historia de CityHuertas. */}
      <section className="nosotros" aria-label="Quiénes somos">
        <article className="nosotros__reto" aria-labelledby="titulo-reto">
          <p className="nosotros__antetitulo">El reto</p>
          <h2 id="titulo-reto">Abastecer productos agroecológicos de forma consistente</h2>
          <p>
            La agricultura urbana y periurbana sí produce: en Bogotá hay muchas
            huertas que cultivan alimentos frescos y de alta calidad. Pero cada
            huerta, por sí sola, tiene limitaciones para trabajar con restaurantes:
          </p>
          <ul className="nosotros__lista">
            {limitaciones.map(({ texto, Icono }) => (
              <li key={texto}>
                <Icono size={20} aria-hidden="true" />
                {texto}
              </li>
            ))}
          </ul>
          <p className="nosotros__cierre">
            Por eso, aunque hay producción, es difícil asumir y cumplir contratos
            de abastecimiento.
          </p>
        </article>

        <article className="nosotros__historia" aria-labelledby="titulo-historia">
          <p className="nosotros__antetitulo">Nuestra historia</p>
          <h2 id="titulo-historia">
            Transformamos los espacios urbanos en ecosistemas productivos y resilientes
          </h2>
          <p>
            CityHuertas nació en 2020, en medio de la pandemia, a partir de una
            empresa de arquitectura y paisajismo con más de 15 años de
            experiencia en infraestructura verde.
          </p>
          <ul className="nosotros__pilares">
            {pilares.map(({ texto, Icono }) => (
              <li key={texto}>
                <Icono size={22} aria-hidden="true" />
                {texto}
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Qué es CityHuertas, en una frase. */}
      <section className="inicio-intro" aria-label="Sobre CityHuertas">
        <p className="inicio-intro__frase">
          La agroecología es una manera de producir, distribuir y consumir
          alimentos cuidando la naturaleza, las personas y el territorio.
        </p>

        <p className="inicio-intro__detalle">
          En CityHuertas lo contamos con ejemplos reales de fincas como Finca
          Micaela: sus prácticas, sus cultivos y lo que pasa con cada planta
          desde que brota hasta que llega a la mesa.
        </p>
      </section>

      {/* Las secciones del sitio como tarjetas de color. */}
      <section className="explora" aria-labelledby="titulo-explora">
        <h2 id="titulo-explora">Explora CityHuertas</h2>

        <div className="explora__tarjetas">
          {secciones.map(({ id, titulo, texto, Icono, color }) => (
            <a key={id} className={`tarjeta tarjeta--${color}`} href={enlaceA(id)}>
              <Icono className="tarjeta__icono" size={34} strokeWidth={1.6} aria-hidden="true" />

              <span className="tarjeta__titulo">{titulo}</span>
              <span className="tarjeta__descripcion">{texto}</span>

              <span className="tarjeta__flecha" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Dos públicos. */}
      <section className="publicos" aria-labelledby="titulo-publicos">
        <h2 id="titulo-publicos">Para quien cocina y para quien come</h2>

        <div className="publicos__paneles">
          <article className="panel">
            <ChefHat size={30} strokeWidth={1.6} aria-hidden="true" />
            <h3>Restaurantes y hoteles</h3>
            <p>
              Conoce el sabor, la textura y el mejor momento de cosecha de cada
              planta, y pide información para tu cocina.
            </p>
            <div className="panel__acciones">
              <a className="boton" href={enlaceA('contacto')}>
                Solicitar información
              </a>
              <a className="boton boton--borde" href={enlaceA('plantas')}>
                Ver las fichas
              </a>
            </div>
          </article>

          <article className="panel">
            <ShoppingBasket size={30} strokeWidth={1.6} aria-hidden="true" />
            <h3>Quienes consumen</h3>
            <p>
              Entiende qué hay detrás de un alimento agroecológico y por qué vale
              la pena elegirlo.
            </p>
            <div className="panel__acciones">
              <a className="boton boton--borde" href={enlaceA('agroecologia')}>
                Conocer la agroecología
              </a>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}

export default Inicio
