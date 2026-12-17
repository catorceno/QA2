/**
 * calendarPage.js — Agenda / almanaque compartido.
 *
 * Es el mismo componente que se abre desde el listado de habitaciones
 * ("Elegir fechas") y desde el panel de reserva ("Elegir llegada y salida").
 * Cada día es un botón con testID: agenda.{dd}.{mm}.{yyyy}
 * y content-desc: "Noche del dd/mm/yyyy (disponible|no disponible)".
 */
const BasePage = require('./basePage');
const { testIdAgenda, visible, pad } = require('../features/support/fechas');

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

class CalendarPage extends BasePage {

    // 🔹 Selectores
    get mesVisible()   { return $('android=new UiSelector().resourceId("agenda-mes-visible")'); }
    get pista()        { return $('android=new UiSelector().resourceId("almanaque-pista")'); }
    get mesAnterior()  { return $('android=new UiSelector().resourceId("volver-un-mes")'); }
    get mesSiguiente() { return $('~Mostrar el mes de adelante'); }
    get botonListo()   { return $('~Listo'); }

    dia(fecha) { return $(`android=new UiSelector().resourceId("${testIdAgenda(fecha)}")`); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.mesVisible);
        return true;
    }

    /** Avanza de mes hasta que la agenda muestre el mes/año de la fecha pedida. */
    async navegarAlMesDe(fecha) {
        const esperado = `${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`;
        await this.estaVisible();
        for (let intento = 0; intento < 14; intento++) {
            const actual = await this.texto(this.mesVisible);
            if (actual.toLowerCase() === esperado.toLowerCase()) return;
            await this.click(this.mesSiguiente);
            await driver.pause(400);
        }
        throw new Error(`No se pudo llegar al mes "${esperado}" en la agenda`);
    }

    /** Selecciona un día concreto de la agenda. */
    async seleccionarDia(fecha) {
        await this.navegarAlMesDe(fecha);
        const celda = this.dia(fecha);
        await this.esperarVisible(celda);
        if (!(await celda.isEnabled())) {
            throw new Error(`La noche del ${visible(fecha)} no está disponible para reservar`);
        }
        await celda.click();
        await driver.pause(400);
    }

    /**
     * Elige el rango completo check-in / check-out.
     *
     * La agenda que se abre desde el panel de reserva se cierra sola al
     * completar el rango; la que se abre desde el listado de habitaciones
     * exige confirmar con "Listo". Por eso el botón se toca solo si está.
     */
    async seleccionarRango(checkIn, checkOut) {
        await this.seleccionarDia(checkIn);
        await this.seleccionarDia(checkOut);
        await this.captura(`Agenda - rango ${visible(checkIn)} a ${visible(checkOut)}`);

        if (await this.existe(this.botonListo, 3000)) {
            await this.botonListo.click();
        }
        await driver.pause(600);
    }
}

module.exports = new CalendarPage();
