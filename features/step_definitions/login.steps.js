const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect } = require('@wdio/globals');

const LoginPage = require('../../page_objects/login.page');

// ---------- DADO ----------

Given('que la aplicación está en la pantalla de ingreso', async () => {
    await LoginPage.irAPantallaDeIngreso();
    await expect(LoginPage.formulario).toBeDisplayed();
});

// ---------- CUANDO ----------

When('ingreso el usuario {string}', async (usuario) => {
    await LoginPage.ingresarUsuario(usuario);
});

When('ingreso la contraseña {string}', async (contrasena) => {
    await LoginPage.ingresarContrasena(contrasena);
});

When('presiono el botón ingresar', async () => {
    await LoginPage.presionarIngresar();
});

When('presiono el enlace para crear una cuenta', async () => {
    await LoginPage.tocar(LoginPage.enlaceCrearCuenta);
});

// ---------- ENTONCES ----------

Then('debería acceder al catálogo de productos', async () => {
    await LoginPage.esperarVisible(LoginPage.pestanaCatalogo);
    await expect(LoginPage.pestanaCatalogo).toBeDisplayed();
    await expect(LoginPage.formulario).not.toBeDisplayed();
});

Then('debería ver el mensaje de error {string}', async (mensajeEsperado) => {
    const mensaje = await LoginPage.obtenerMensajeError();
    await expect(mensaje).toContain(mensajeEsperado);
});

Then('debería ver el formulario de alta de cliente', async () => {
    const formularioAlta = LoginPage.porId('panel-alta-cliente');
    await LoginPage.esperarVisible(formularioAlta);
    await expect(formularioAlta).toBeDisplayed();
});
