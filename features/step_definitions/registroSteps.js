/**
 * registroSteps.js — Inciso 3: registro de un usuario nuevo y reserva de 2 noches.
 */
const { When, Then } = require('@wdio/cucumber-framework');
const assert = require('assert');

const LoginPage = require('../../page_objects/loginPage');
const SignupPage = require('../../page_objects/signupPage');
const RoomDetailPage = require('../../page_objects/roomDetailPage');
const BookingPage = require('../../page_objects/bookingPage');
const contexto = require('../support/contexto');
const { rangoDeEstadia, usuarioUnico } = require('../support/fechas');

When('Voy al formulario de registro de un nuevo usuario', async () => {
    await LoginPage.irAlRegistro();
    assert.strictEqual(await SignupPage.estaVisible(), true,
        'No se abrió el formulario de registro');
    await SignupPage.captura('Formulario de registro vacío');
});

When('Registro un usuario nuevo con nombre completo {string} y clave {string}',
    async (nombre, clave) => {
        // El usuario se genera único en cada corrida: la app rechaza duplicados
        // con "El usuario ya existe." y exige el patrón ^[a-zA-Z0-9]{4,20}$
        const usuario = usuarioUnico('qa');
        contexto.usuario = await SignupPage.registrarUsuario({
            nombre,
            usuario,
            correo: `${usuario}@correo.test`,   // el dominio debe terminar en .test
            clave
        });
    });

Then('Debería volver a la pantalla de inicio de sesión', async () => {
    // Tras crear la cuenta la app NO deja la sesión iniciada: vuelve al login
    assert.strictEqual(await LoginPage.estaVisible(), true,
        'La aplicación no volvió a la pantalla de inicio de sesión después de crear la cuenta');
    await LoginPage.captura('Vuelta al login tras crear la cuenta');
});

When('Ingreso con el usuario recién registrado', async () => {
    assert.ok(contexto.usuario, 'No hay un usuario registrado en este escenario');
    await LoginPage.iniciarSesion(contexto.usuario.usuario, contexto.usuario.clave);
});

When('Reservo la habitación por {int} noches a nombre de {string} con el correo del usuario registrado',
    async (noches, nombre) => {
        assert.ok(contexto.usuario, 'No hay un usuario registrado en este escenario');

        // Se usa un check-in distinto al del inciso 2 para no pedir noches
        // que ya quedaron ocupadas por la reserva de 6 noches.
        contexto.rango = rangoDeEstadia(noches, 30);

        await RoomDetailPage.abrirPanelDeReserva();
        await BookingPage.completarReserva({
            checkIn: contexto.rango.checkIn,
            checkOut: contexto.rango.checkOut,
            nombre,
            correo: contexto.usuario.correo
        });
    });
