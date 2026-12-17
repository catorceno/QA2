/**
 * fechas.js — utilidades de fechas para la agenda del hotel.
 * La app identifica cada día del calendario con el testID: agenda.{dd}.{mm}.{yyyy}
 */

const pad = (n) => String(n).padStart(2, '0');

/** Devuelve una fecha desplazada N días desde hoy. */
function enDias(dias) {
    const f = new Date();
    f.setHours(12, 0, 0, 0);
    f.setDate(f.getDate() + dias);
    return f;
}

/** testID del día dentro de la agenda: agenda.07.01.2027 */
function testIdAgenda(fecha) {
    return `agenda.${pad(fecha.getDate())}.${pad(fecha.getMonth() + 1)}.${fecha.getFullYear()}`;
}

/** Formato ISO yyyy-mm-dd */
function iso(fecha) {
    return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}`;
}

/** Formato visible dd/mm/yyyy */
function visible(fecha) {
    return `${pad(fecha.getDate())}/${pad(fecha.getMonth() + 1)}/${fecha.getFullYear()}`;
}

/**
 * Calcula el rango de una estadía.
 * @param {number} noches cantidad de noches a reservar
 * @param {number} desdeHoy días de anticipación del check-in (por defecto 7)
 */
function rangoDeEstadia(noches, desdeHoy = 7) {
    const checkIn = enDias(desdeHoy);
    const checkOut = enDias(desdeHoy + noches);
    return { checkIn, checkOut, noches };
}

/** Usuario único para no chocar con registros previos (regla: ^[a-zA-Z0-9]{4,20}$) */
function usuarioUnico(prefijo = 'qa') {
    return `${prefijo}${Date.now().toString().slice(-8)}`;
}

module.exports = { enDias, testIdAgenda, iso, visible, rangoDeEstadia, usuarioUnico, pad };
