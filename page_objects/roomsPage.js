/**
 * roomsPage.js — Listado de habitaciones (RoomSearchScreen) y barra de pestañas.
 *
 * Cada tarjeta de habitación es un botón cuyo content-desc arranca con el
 * número de habitación, por ejemplo:
 *   "H101, Simple, Capacidad: 1 · Vista: Interior, Bs 180 / noche, Elija fechas"
 * y el botón de reserva rápida es "Pedir el cuarto H101".
 */
const BasePage = require('./basePage');

class RoomsPage extends BasePage {

    // 🔹 Selectores
    get cabecera()          { return $('android=new UiSelector().resourceId("cabecera-hotel-texto")'); }
    get buscador()          { return $('android=new UiSelector().resourceId("caja-busqueda-habitacion")'); }
    get textoFechas()       { return $('android=new UiSelector().resourceId("llegada-salida-texto")'); }
    get botonElegirFechas() { return $('~Elegir fechas'); }
    get filtroHuespedes()   { return $('android=new UiSelector().resourceId("huespedes-filtro-lista")'); }
    get filtroTipo()        { return $('android=new UiSelector().resourceId("clase-de-cuarto")'); }
    get cantidadCuartos()   { return $('android=new UiSelector().resourceId("numero-de-habitaciones")'); }
    get listaVacia()        { return $('android=new UiSelector().resourceId("listado-alojamiento-vacio")'); }

    // Pestañas inferiores
    get tabHabitaciones()   { return $('android=new UiSelector().resourceId("navegacion-habitaciones")'); }
    get tabReservas()       { return $('~Pestaña de mis reservas'); }
    get tabCuenta()         { return $('~Ver mi perfil de huésped'); }

    get tarjetas()          { return $$('//android.widget.Button[contains(@content-desc, ", Capacidad:")]'); }
    tarjetaDe(habitacion)   { return $(`android=new UiSelector().descriptionStartsWith("${habitacion},")`); }
    botonReservarDe(h)      { return $(`~Pedir el cuarto ${h}`); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.cantidadCuartos);
        return (await this.texto(this.cabecera)) === 'Habitaciones';
    }

    /** Devuelve el número de la primera habitación del listado, por ejemplo "H101". */
    async primeraHabitacion() {
        await this.esperarVisible(this.cantidadCuartos);
        const tarjetas = await this.tarjetas;
        if (!tarjetas.length) throw new Error('El listado no muestra ninguna habitación');
        const desc = await tarjetas[0].getAttribute('content-desc');
        const numero = desc.split(',')[0].trim();
        return numero;
    }

    /** Abre el detalle de una habitación tocando su tarjeta. */
    async abrirDetalleDe(habitacion) {
        await this.captura('Listado de habitaciones');
        await this.click(this.tarjetaDe(habitacion));
    }

    async buscar(texto) {
        await this.escribir(this.buscador, texto);
        await driver.pause(800);
    }

    /**
     * Abre la pestaña "Mis reservas".
     *
     * Al confirmar una reserva la app queda en el detalle de la habitación,
     * que es una pantalla apilada y NO muestra la barra de pestañas, y encima
     * puede haber quedado abierto el aviso de "Reserva confirmada". Por eso
     * primero se cierra el aviso y se vuelve al listado.
     */
    async irAMisReservas() {
        const aceptarAviso = $('android=new UiSelector().resourceId("ventana-aviso-aceptar")');
        if (await this.existe(aceptarAviso, 4000)) {
            await this.captura('Aviso de reserva confirmada');
            await aceptarAviso.click();
            await driver.pause(800);
        }

        const botonVolver = $('android=new UiSelector().resourceId("boton-retroceso-barra")');
        for (let intento = 0; intento < 3; intento++) {
            if (await this.existe(this.tabReservas, 3000)) break;
            if (await this.existe(botonVolver, 2000)) {
                await botonVolver.click();
            } else {
                await driver.back();
            }
            await driver.pause(1000);
        }

        await this.click(this.tabReservas);
    }
}

module.exports = new RoomsPage();
