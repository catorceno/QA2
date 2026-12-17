/**
 * comunesSteps.js — pasos compartidos por los tres incisos.
 */
const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('assert');

const LoginPage = require('../../page_objects/loginPage');
const RoomsPage = require('../../page_objects/roomsPage');
const RoomDetailPage = require('../../page_objects/roomDetailPage');
const BookingPage = require('../../page_objects/bookingPage');
const ReservationsPage = require('../../page_objects/reservationsPage');
const contexto = require('../support/contexto');
const { visible } = require('../support/fechas');

// ---------- Acceso ----------
Given('Que estoy en la pantalla de inicio de sesión', async () => {
    assert.strictEqual(await LoginPage.estaVisible(), true,
        'No se mostró el formulario de inicio de sesión');
    await LoginPage.captura('Pantalla de inicio de sesión');
});

Given('Que ingreso a la aplicación con el usuario {string} y la clave {string}',
    async (usuario, clave) => {
        contexto.limpiar();
        await LoginPage.iniciarSesion(usuario, clave);
        assert.strictEqual(await RoomsPage.estaVisible(), true,
            `No se pudo ingresar con el usuario ${usuario}`);
    });

Then('Debería ver la pantalla de habitaciones', async () => {
    assert.strictEqual(await RoomsPage.estaVisible(), true,
        'No se llegó al listado de habitaciones');
    await RoomsPage.captura('Pantalla de habitaciones');
});

// ---------- Detalle de la habitación ----------
When('Abro el detalle de la primera habitación disponible', async () => {
    contexto.habitacion = await RoomsPage.primeraHabitacion();
    await RoomsPage.abrirDetalleDe(contexto.habitacion);
});

Then('Debería ver los datos de la habitación en su detalle', async () => {
    assert.strictEqual(await RoomDetailPage.estaVisible(), true,
        'No se abrió el detalle de la habitación');
    contexto.detalle = await RoomDetailPage.datosPrincipales();

    assert.ok(contexto.detalle.titulo.includes(contexto.habitacion),
        `El detalle muestra "${contexto.detalle.titulo}" en lugar de la habitación ${contexto.habitacion}`);
    assert.ok(contexto.detalle.tipo.length > 0, 'El detalle no muestra el tipo de habitación');
    assert.ok(contexto.detalle.capacidad.length > 0, 'El detalle no muestra la capacidad');
    assert.ok(/Bs/.test(contexto.detalle.tarifa),
        `La tarifa por noche no tiene el formato esperado: "${contexto.detalle.tarifa}"`);
    assert.ok(contexto.detalle.servicios.length > 0, 'El detalle no muestra los servicios');
});

// ---------- Confirmación de la reserva ----------
Then('La reserva debería confirmarse por {int} noches', async (noches) => {
    assert.ok(contexto.rango, 'No se registró el rango de fechas de la reserva');

    const nochesEnPanel = await BookingPage.cantidadDeNoches();
    assert.strictEqual(nochesEnPanel, String(noches),
        `El panel indica ${nochesEnPanel} noches y se esperaban ${noches}`);

    contexto.reserva = { total: await BookingPage.totalDeLaReserva() };
    assert.ok(/Bs/.test(contexto.reserva.total),
        `El total de la reserva no tiene el formato esperado: "${contexto.reserva.total}"`);

    await BookingPage.confirmarReserva();
    assert.strictEqual(await BookingPage.existe(BookingPage.panel, 5000), false,
        'El panel de reserva sigue abierto: la solicitud no se confirmó');
});

// ---------- Verificación en Mis reservas ----------
When('Voy a la sección de mis reservas', async () => {
    await RoomsPage.irAMisReservas();
    assert.strictEqual(await ReservationsPage.estaVisible(), true,
        'No se abrió la pantalla de mis reservas');
});

Then('Debería ver la reserva de la habitación por {int} noches en estado {string}',
    async (noches, estadoEsperado) => {
        const { checkIn, checkOut } = contexto.rango;

        let id = await ReservationsPage.buscarReservaPorRango(checkIn, checkOut, noches);
        if (!id) {
            await ReservationsPage.refrescar();
            id = await ReservationsPage.buscarReservaPorRango(checkIn, checkOut, noches);
        }
        assert.ok(id, `No se encontró ninguna reserva de ${visible(checkIn)} a ${visible(checkOut)} por ${noches} noches`);

        const datos = await ReservationsPage.datosDeLaReserva(id);
        assert.strictEqual(datos.estado, estadoEsperado,
            `La reserva ${id} está en estado "${datos.estado}" y se esperaba "${estadoEsperado}"`);
        assert.ok(datos.periodo.includes(`${noches} noche`),
            `El periodo de la reserva ${id} no indica ${noches} noches: "${datos.periodo}"`);
    });
