import otrasEspecies from '../../data/otrasEspecies'
import './OtrasEspecies.css'

// Muestra del portafolio: otras especies que cultiva CityHuertas, por categoría.
function OtrasEspecies() {
  return (
    <section className="especies" aria-labelledby="titulo-especies">
      <h2 id="titulo-especies">Otras especies que cultivamos</h2>
      <p className="especies__intro">
        Además de las plantas con ficha, CityHuertas tiene un portafolio de
        especies poco comunes para la cocina.
      </p>

      <ul className="especies__lista">
        {otrasEspecies.map(({ categoria, nombre, foto }) => (
          <li key={nombre} className="especie">
            <img
              src={`${import.meta.env.BASE_URL}imagenes/${foto}`}
              alt={nombre}
              loading="lazy"
              width="400"
              height="300"
            />
            <div className="especie__texto">
              <span className="especie__categoria">{categoria}</span>
              <strong>{nombre}</strong>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OtrasEspecies
