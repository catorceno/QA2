/**
 * bookingPage.js — Panel de solicitud de reserva (ReservationModal).
 *
 * Límites de la app relevados en pantalla:
 *   "Check-in entre <mañana> y <+180 días> · de 1 a 14 noches"
 * Campos obligatorios: fechas, titular, correo, hora estimada de llegada
 * y la casilla de la política de cancelación.
 */
const BasePage = require('./basePage');
const CalendarPage = require('./calendarPage');
const { visible } = require('../features/support/fechas');

class BookingPage extends BasePage {

    // 🔹 Selectores
    get panel()            { return $('android=new UiSelector().resourceId("panel-solicitud-cuarto")'); }
    get cuartoElegido()    { return $('android=new UiSelector().resourceId("apartado-cuarto-elegido")'); }
    get botonFechas()      { return $('android=new UiSelector().resourceId("boton-noches-apartado")'); }
    get periodo()          { return $('android=new UiSelector().resourceId("estadia-nueva-periodo")'); }
    get limites()          { return $('android=new UiSelector().resourceId("estadia-nueva-limites")'); }
    get selectorHuespedes(){ return $('android=new UiSelector().resourceId("estadia-nueva-personas")'); }
    get grupoDatos()       { return $('android=new UiSelector().resourceId("solicitud-datos-persona")'); }
    get campoTitular()     { return $('~Responsable del apartado'); }
    get campoCorreo()      { return $('(//*[@resource-id="solicitud-datos-persona"]//android.widget.EditText)[2]'); }
    get selectorHora()     { return $('android=new UiSelector().resourceId("estadia-nueva-hora")'); }
    get casillaPolitica()  { return $('~Marcar acuerdo con la política'); }
    get noches()           { return $('android=new UiSelector().resourceId("apartado-cuenta-noches")'); }
    get tarifa()           { return $('android=new UiSelector().resourceId("tarifa-del-apartado")'); }
    get total()            { return $('android=new UiSelector().resourceId("apartado-importe")'); }
    get botonConfirmar()   { return $('android=new UiSelector().resourceId("apartado-cerrar-trato")'); }
    get botonCancelar()    { return $('~Cancelar'); }
    get avisoPanel()       { return $('android=new UiSelector().resourceId("aviso-del-apartado")'); }
    get franjaMensaje()    { return $('android=new UiSelector().resourceId("franja-mensaje-temporal")'); }

    opcionDeLista(texto)   { return $(`android=new UiSelector().text("${texto}")`); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.panel);
        return this.panel.isDisplayed();
    }

    async elegirFechas(checkIn, checkOut) {
        await this.click(this.botonFechas);
        await CalendarPage.seleccionarRango(checkIn, checkOut);
        await this.esperarVisible(this.periodo);

        // El panel debe reflejar el rango recién elegido antes de seguir
        const esperado = visible(checkIn);
        try {
            await browser.waitUntil(
                async () => (await this.periodo.getText()).includes(esperado),
                { timeout: 15000 }
            );
        } catch (e) {
            const actual = await this.texto(this.periodo);
            throw new Error(
                `El panel de reserva no tomó las fechas elegidas (${esperado}): muestra "${actual}"`
            );
        }
    }

    async elegirHoraDeLlegada(hora = '16:00 - 18:00') {
        await this.click(this.selectorHora);
        const opcion = this.opcionDeLista(hora);
        await this.esperarVisible(opcion, 10000);
        await opcion.click();
        await driver.pause(400);
    }

    async cargarDatosDelTitular(nombre, correo) {
        await this.escribir(this.campoTitular, nombre);
        await this.escribir(this.campoCorreo, correo);
    }

    async aceptarPolitica() {
        await this.click(this.casillaPolitica);
    }

    /**
     * Trae a la vista el resumen de la reserva (Noches / Tarifa / Total).
     *
     * El panel tiene su propio ScrollView y esas tres filas quedan debajo del
     * pliegue, así que ni siquiera figuran en el árbol hasta que se hace scroll.
     * El botón "Confirmar reserva" sí es un pie fijo y siempre está visible.
     */
    async verResumen() {
        if (await this.existe(this.noches, 2000)) return;

        // 1) UiScrollable sobre el scroll del panel (instancia 1) y, si no, el de la pantalla
        for (const instancia of [1, 0]) {
            try {
                const el = await $(
                    `android=new UiScrollable(new UiSelector().scrollable(true).instance(${instancia}))`
                    + '.scrollIntoView(new UiSelector().resourceId("apartado-cuenta-noches"))'
                );
                await el.isExisting();
                if (await this.existe(this.noches, 2000)) return;
            } catch (e) {
                // se prueba con el siguiente contenedor desplazable
            }
        }

        // 2) Respaldo: gesto de scroll dentro del área del propio panel
        const rect = await this.panel.getRect();
        for (let intento = 0; intento < 4; intento++) {
            if (await this.existe(this.noches, 1500)) return;
            await driver.execute('mobile: scrollGesture', {
                left: Math.round(rect.x + 5),
                top: Math.round(rect.y + 5),
                width: Math.round(rect.width - 10),
                height: Math.round(rect.height - 10),
                direction: 'down',
                percent: 0.8
            }).catch(() => {});
        }

        await this.esperarVisible(this.noches);
    }

    async cantidadDeNoches() {
        await this.verResumen();
        return this.texto(this.noches);
    }

    async totalDeLaReserva() {
        await this.verResumen();
        return this.texto(this.total);
    }

    /** Flujo completo de la solicitud de reserva. */
    async completarReserva({ checkIn, checkOut, nombre, correo, hora = '16:00 - 18:00' }) {
        await this.estaVisible();
        await this.captura('Panel de reserva recién abierto');
        await this.elegirFechas(checkIn, checkOut);
        await this.cargarDatosDelTitular(nombre, correo);
        await this.elegirHoraDeLlegada(hora);
        await this.aceptarPolitica();
        await this.verResumen();
        await this.captura(`Resumen antes de confirmar - ${visible(checkIn)} a ${visible(checkOut)}`);
    }

    async confirmarReserva() {
        await this.esperarVisible(this.botonConfirmar);

        // El botón se habilita cuando el formulario queda válido, pero la app
        // no siempre refleja ese estado en el árbol de accesibilidad: se espera
        // un rato y se toca igual. Si de verdad faltaba un dato, lo delata el
        // panel que no se cierra, con su mensaje de aviso.
        await browser
            .waitUntil(async () => this.botonConfirmar.isEnabled(), { timeout: 10000 })
            .catch(() => {});

        await this.botonConfirmar.click();
        await driver.pause(1500);
        await this.captura('Reserva confirmada');
    }

    /** Texto de la franja temporal de confirmación, si llegó a capturarse. */
    async mensajeDeConfirmacion() {
        if (await this.existe(this.franjaMensaje, 6000)) return this.texto(this.franjaMensaje);
        return '';
    }
}

module.exports = new BookingPage();
