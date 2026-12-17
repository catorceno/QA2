const { Before } = require('@wdio/cucumber-framework');

const PAQUETE_APP = 'test.tiendaqa.mobile';

/**
 * Antes de cada escenario deja la app en estado limpio: borra los datos
 * guardados (AsyncStorage) y la vuelve a abrir, para que ningún escenario
 * herede la sesión del anterior.
 *
 * Si el driver no soporta "mobile: clearApp", el paso Antecedentes del
 * feature cierra la sesión por la interfaz como respaldo.
 */
Before(async () => {
    try {
        await driver.execute('mobile: clearApp', { appId: PAQUETE_APP });
    } catch (error) {
        console.log(`[hooks] No se pudo limpiar la app: ${error.message}`);
    }
    await driver.activateApp(PAQUETE_APP);
});
