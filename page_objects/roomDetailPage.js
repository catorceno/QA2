/**
 * roomDetailPage.js — Detalle de una habitación (RoomDetailScreen).
 */
const BasePage = require('./basePage');

class RoomDetailPage extends BasePage {

    // 🔹 Selectores
    get titulo()       { return $('android=new UiSelector().resourceId("rotulo-alojamiento")'); }
    get descripcion()  { return $('android=new UiSelector().resourceId("ficha-cuarto-resena")'); }
    get tipo()         { return $('android=new UiSelector().resourceId("ficha-cuarto-clase")'); }
    get capacidad()    { return $('android=new UiSelector().resourceId("alojamiento-plazas-texto")'); }
    get tarifa()       { return $('android=new UiSelector().resourceId("alojamiento-costo-texto")'); }
    get piso()         { return $('android=new UiSelector().resourceId("alojamiento-nivel-texto")'); }
    get vista()        { return $('android=new UiSelector().resourceId("ficha-cuarto-panorama")'); }
    get servicios()    { return $('android=new UiSelector().resourceId("ficha-cuarto-comodidades")'); }
    get ocupacion()    { return $('android=new UiSelector().resourceId("cuarto-estadias-activas")'); }
    get situacion()    { return $('android=new UiSelector().resourceId("ficha-cuarto-situacion")'); }
    get verCalendario(){ return $('~Abrir la agenda del cuarto'); }
    get botonReservar(){ return $('~Reservar'); }
    get botonVolver()  { return $('android=new UiSelector().resourceId("boton-retroceso-barra")'); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.titulo);
        return this.titulo.isDisplayed();
    }

    /** Lee de una sola vez los datos principales de la ficha. */
    async datosPrincipales() {
        await this.estaVisible();
        const datos = {
            titulo:      await this.texto(this.titulo),
            tipo:        await this.texto(this.tipo),
            capacidad:   await this.texto(this.capacidad),
            tarifa:      await this.texto(this.tarifa),
            piso:        await this.texto(this.piso),
            vista:       await this.texto(this.vista),
            descripcion: await this.texto(this.descripcion),
            servicios:   await this.texto(this.servicios)
        };
        await this.captura(`Detalle de la habitación - ${datos.titulo}`);
        return datos;
    }

    async abrirPanelDeReserva() {
        await this.click(this.botonReservar);
    }
}

module.exports = new RoomDetailPage();
