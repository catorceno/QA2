/**
 * reservationsPage.js — Pantalla "Mis reservas" (MyReservationsScreen).
 *
 * Cada reserva se identifica con un código propio (R0001, R0002, ...) y sus
 * testID son dinámicos:
 *   booking_item_{id}    -> ficha de la estadía
 *   booking_state_{id}   -> estado (Confirmada / Cancelada / No presentado)
 *   estadia-periodo-{id} -> "dd/mm/yyyy → dd/mm/yyyy · N noches"
 *   costo.{id}           -> importe total
 */
const BasePage = require('./basePage');
const { visible } = require('../features/support/fechas');

class ReservationsPage extends BasePage {

    // 🔹 Selectores
    get cabecera()        { return $('android=new UiSelector().resourceId("cabecera-hotel-texto")'); }
    get cupo()            { return $('android=new UiSelector().resourceId("cupo-de-reservas")'); }
    get filtroEstado()    { return $('android=new UiSelector().resourceId("selector-situacion-reserva")'); }
    get botonActualizar() { return $('~Volver a leer las reservas'); }
    get conteo()          { return $('android=new UiSelector().resourceId("conteo-de-estadias")'); }
    get sinDatos()        { return $('android=new UiSelector().resourceId("reservas-sin-datos")'); }

    get periodos()        { return $$('//*[starts-with(@resource-id, "estadia-periodo-")]'); }
    ficha(id)             { return $(`android=new UiSelector().resourceId("booking_item_${id}")`); }
    estado(id)            { return $(`android=new UiSelector().resourceId("booking_state_${id}")`); }
    periodo(id)           { return $(`android=new UiSelector().resourceId("estadia-periodo-${id}")`); }
    costo(id)             { return $(`android=new UiSelector().resourceId("costo.${id}")`); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.conteo, 25000);
        return (await this.texto(this.cabecera)) === 'Mis reservas';
    }

    async refrescar() {
        await this.click(this.botonActualizar);
        await driver.pause(1000);
    }

    /**
     * Busca la reserva cuyo periodo coincide con el rango y las noches pedidas.
     * @returns {Promise<string|null>} el código de la reserva, por ejemplo "R0007"
     */
    async buscarReservaPorRango(checkIn, checkOut, noches) {
        const esperado = `${visible(checkIn)} → ${visible(checkOut)}`;
        await this.estaVisible();
        const filas = await this.periodos;
        for (const fila of filas) {
            const texto = (await fila.getText()).trim();
            if (texto.includes(esperado) && texto.includes(`${noches} noche`)) {
                const rid = await fila.getAttribute('resource-id');
                return rid.replace('estadia-periodo-', '');
            }
        }
        return null;
    }

    /** Devuelve los datos visibles de una reserva ya identificada. */
    async datosDeLaReserva(id) {
        const datos = {
            id,
            estado:  await this.texto(this.estado(id)),
            periodo: await this.texto(this.periodo(id)),
            costo:   await this.texto(this.costo(id))
        };
        await this.captura(`Mis reservas - ${id} (${datos.estado})`);
        return datos;
    }
}

module.exports = new ReservationsPage();
