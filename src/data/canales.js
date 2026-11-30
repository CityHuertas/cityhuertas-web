/*
 * Canales de contacto directo de CityHuertas.
 * Para cambiar el número, el correo o la cuenta, edita solo este archivo.
 */
const NUMERO_WHATSAPP = '573134516268' // con indicativo 57, sin + ni espacios
const MENSAJE_WHATSAPP = 'Hola CityHuertas, quiero información sobre sus cosechas.'

export const whatsapp = {
  nombre: 'WhatsApp',
  texto: '+57 313 451 6268',
  url: `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`,
}

export const correo = {
  nombre: 'Correo',
  texto: 'cityhuerta@gmail.com',
  url: 'mailto:cityhuerta@gmail.com',
}

export const instagram = {
  nombre: 'Instagram',
  texto: '@cityhuertas_col',
  url: 'https://www.instagram.com/cityhuertas_col/',
}

const canales = [whatsapp, correo, instagram]

export default canales
