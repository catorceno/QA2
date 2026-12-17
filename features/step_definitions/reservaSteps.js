/**
 * reservaSteps.js — Inciso 2: reserva de una habitación por 6 noches.
 */
const { When } = require('@wdio/cucumber-framework');

const RoomDetailPage = require('../../page_objects/roomDetailPage');
const BookingPage = require('../../page_objects/bookingPage');
const contexto = require('../support/contexto');
const { rangoDeEstadia } = require('../support/fechas');

When('Reservo la habitación por {int} noches a nombre de {string} con el correo {string}',
    async (noches, nombre, correo) => {
        // El check-in se toma con 7 días de anticipación para respetar el
        // límite de la app: "Check-in entre mañana y los próximos 180 días".
        contexto.rango = rangoDeEstadia(noches, 7);

        await RoomDetailPage.abrirPanelDeReserva();
        await BookingPage.completarReserva({
            checkIn: contexto.rango.checkIn,
            checkOut: contexto.rango.checkOut,
            nombre,
            correo
        });
    });
