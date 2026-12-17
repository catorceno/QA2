/**
 * contexto.js — estado compartido entre step definitions de un mismo escenario.
 * Guarda la habitación elegida, el rango de fechas y el usuario registrado.
 */
const contexto = {
    habitacion: null,
    detalle: null,
    rango: null,
    usuario: null,
    reserva: null,
    limpiar() {
        this.habitacion = null;
        this.detalle = null;
        this.rango = null;
        this.usuario = null;
        this.reserva = null;
    }
};

module.exports = contexto;
