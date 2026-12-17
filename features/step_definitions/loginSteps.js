import { Before, Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'expect-webdriverio';
import LoginPage from '../../pageObjects/loginPage.js';
import CatalogoPage from '../../pageObjects/catalogoPage.js';

const APP_ID = 'test.tiendaqa.mobile';

Before({ tags: '@inciso1 or @inciso2 or @humo' }, async () => {
    // Reinicia la aplicación para que cada escenario parta desde la
    // pantalla de ingreso. Primero se intenta un reinicio simple, que es
    // rápido porque conserva el bundle de React Native en caché.
    await driver.execute('mobile: terminateApp', { appId: APP_ID });
    await driver.execute('mobile: activateApp', { appId: APP_ID });

    await browser.waitUntil(
        async () => (await LoginPage.campoUsuario.isExisting())
            || (await CatalogoPage.encabezado.isExisting()),
        {
            timeout: 120000,
            interval: 2000,
            timeoutMsg: 'La aplicación no terminó de cargar tras reiniciarla',
        },
    );

    // Si quedó una sesión abierta, recién ahí se borran los datos.
    if (!(await LoginPage.campoUsuario.isExisting())) {
        await driver.execute('mobile: clearApp', { appId: APP_ID });
        await driver.execute('mobile: activateApp', { appId: APP_ID });
        await LoginPage.campoUsuario.waitForDisplayed({
            timeout: 180000,
            timeoutMsg: 'La pantalla de ingreso no se mostró tras limpiar los datos',
        });
    }
});

Given('que estoy en la pantalla de ingreso', async () => {
    await expect(LoginPage.campoUsuario).toBeDisplayed();
});

When('ingreso el usuario {string} y la contraseña {string}', async (usuario, contrasena) => {
    await LoginPage.ingresarUsuario(usuario);
    await LoginPage.ingresarContrasena(contrasena);
});

When('presiono el botón Ingresar', async () => {
    await LoginPage.presionarIngresar();
});

Then('debería ver la pantalla de catálogo', async () => {
    await expect(CatalogoPage.encabezado).toBeDisplayed();
    await expect(CatalogoPage.encabezado).toHaveText('Catálogo');
});

Then('debería ver el mensaje de error {string}', async (mensajeEsperado) => {
    await expect(LoginPage.mensajeError).toBeDisplayed();
    await expect(LoginPage.mensajeError).toHaveText(mensajeEsperado);
});

Then('debería permanecer en la pantalla de ingreso', async () => {
    await expect(LoginPage.botonIngresar).toBeDisplayed();
});
