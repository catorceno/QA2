/**
 * loginSteps.js — Inciso 1: acceso a la aplicación.
 */
const { When, Then } = require('@wdio/cucumber-framework');
const assert = require('assert');

const LoginPage = require('../../page_objects/loginPage');

When('Ingreso el usuario {string} y la clave {string}', async (usuario, clave) => {
    await LoginPage.ingresarCredenciales(usuario, clave);
});

When('Presiono el botón de ingresar', async () => {
    await LoginPage.presionarIngresar();
});

Then('Debería ver un mensaje de credenciales rechazadas', async () => {
    const mensaje = await LoginPage.textoDeRechazo();
    await LoginPage.captura('Credenciales rechazadas');
    assert.ok(mensaje.length > 0,
        'La aplicación no mostró ningún mensaje al rechazar las credenciales');
    assert.strictEqual(await LoginPage.estaVisible(), true,
        'La aplicación dejó entrar con credenciales inválidas');
});
