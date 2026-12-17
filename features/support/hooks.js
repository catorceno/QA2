/**
 * hooks.js — enganches de Cucumber.
 *
 *  - Before: deja la app en la pantalla de login con los datos de prueba
 *            limpios, para que cada escenario sea independiente.
 *  - After : adjunta una captura de pantalla al reporte de Allure, tanto si el
 *            escenario pasó como si falló, para evidenciar la ejecución.
 */
const { Before, After } = require('@wdio/cucumber-framework');
const allureReporter = require('@wdio/allure-reporter').default;

const LoginPage = require('../../page_objects/loginPage');
const contexto = require('./contexto');

const PAQUETE = 'test.hotelqa.mobile';

/**
 * Borra los datos de la app y la vuelve a abrir.
 * Es más confiable que cerrar sesión por pantalla: la app guarda la sesión
 * y las reservas en disco, así que reiniciarla sin más dejaría al huésped
 * adentro y arrastraría las reservas de los escenarios anteriores.
 */
async function reiniciarAplicacion() {
    try {
        await driver.execute('mobile: clearApp', { appId: PAQUETE });
    } catch (e) {
        // Si el driver no soporta clearApp, al menos se reinicia el proceso
        await driver.terminateApp(PAQUETE).catch(() => {});
    }

    await driver.activateApp(PAQUETE).catch(() => {});
    await LoginPage.esperarVisible(LoginPage.bloqueAcceso, 40000);
}

Before(async function (escenario) {
    contexto.limpiar();
    allureReporter.addFeature(escenario.gherkinDocument.feature.name);
    const etiquetas = (escenario.pickle.tags || []).map(t => t.name).join(', ');
    if (etiquetas) allureReporter.addLabel('tags', etiquetas);
    await reiniciarAplicacion();
});

After(async function (escenario) {
    // El framework entrega el estado como texto ('PASSED', 'FAILED', ...)
    const estado = String(escenario?.result?.status ?? '').toUpperCase();
    const paso = estado === 'PASSED';

    const png = await driver.takeScreenshot();
    allureReporter.addAttachment(
        paso ? 'Resultado final del escenario' : 'Estado de la pantalla al fallar',
        Buffer.from(png, 'base64'),
        'image/png'
    );
});
