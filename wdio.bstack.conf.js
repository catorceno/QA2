/**
 * wdio.bstack.conf.js — ejecución en BrowserStack App Automate.
 *
 * Reutiliza todo lo de wdio.conf.js (specs, cucumberOpts, reporters, hooks)
 * y solo cambia el destino: en vez del Appium local, el hub de BrowserStack.
 *
 *   npx wdio run wdio.bstack.conf.js --cucumberOpts.tags="@inciso1"
 */
const fs = require('fs');
const path = require('path');
const { config: base } = require('./wdio.conf.js');

// Carga simple del .env para las corridas locales (en Jenkins las variables
// las inyecta el wrapper browserstack() desde la credencial guardada).
try {
    const env = fs.readFileSync(path.resolve(__dirname, '.env'), 'utf8');
    for (const linea of env.split(/\r?\n/)) {
        const m = linea.match(/^\s*([A-Z_]+)\s*=\s*(.+)\s*$/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
} catch (e) { /* sin .env: se usan las variables del entorno */ }

// La app ya subida a BrowserStack (App Management).
// En Jenkins se puede sobreescribir con la variable BROWSERSTACK_APP_ID.
const APP = process.env.BROWSERSTACK_APP_ID
    || 'bs://d7d5c95fddbafb832aac8a46198c35c5e0b780a8';

// Se aceptan las dos grafías por compatibilidad con el .env del proyecto.
const ACCESS_KEY = process.env.BROWSERSTACK_ACCESS_KEY
    || process.env.BROWSERSTACK_ACESS_KEY;

exports.config = {
    ...base,

    user: process.env.BROWSERSTACK_USERNAME,
    key: ACCESS_KEY,

    hostname: 'hub.browserstack.com',
    port: 443,
    protocol: 'https',
    path: '/wd/hub',

    // El Appium corre en la nube: no se levanta el servicio local.
    services: [
        ['browserstack', {
            app: APP,
            browserstackLocal: false   // la app es 100% offline, no hace falta túnel
        }]
    ],

    // El plan gratuito tiene 100 minutos en total: un solo dispositivo.
    maxInstances: 1,

    capabilities: [{
        'bstack:options': {
            deviceName: 'Google Pixel 8',
            osVersion: '14.0',   // Pixel 8 en esta cuenta solo soporta 14.0
            platformName: 'android',
            projectName: 'QA2 - Examen Final',
            buildName: 'EF2-automatizacion-mobile',
            buildIdentifier: '#${BUILD_NUMBER}',
            sessionName: 'Hotel QA - Suite Appium',
            debug: true,            // screenshots paso a paso en el dashboard
            networkLogs: false,     // la app no usa red
            idleTimeout: 120
        },
        'appium:automationName': 'UiAutomator2',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300
        // 'appium:app' lo inyecta el servicio browserstack a partir de `app`
    }]
};
