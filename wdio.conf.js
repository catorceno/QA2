/**
 * wdio.conf.js — ejecución local contra el emulador de Android con Appium.
 *
 *   npm run clean:allure
 *   npx wdio run wdio.conf.js --cucumberOpts.tags="@inciso1"
 *   npx allure serve allure-results
 */
const path = require('path');

exports.config = {

    runner: 'local',
    port: 4723,

    specs: ['./features/**/*.feature'],
    exclude: [],

    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:platformVersion': '17.0',
        'appium:automationName': 'UiAutomator2',

        // La app se reinstala en cada corrida para que los escenarios siempre
        // arranquen con los datos de prueba limpios (el límite de la app es de
        // 4 reservas activas por huésped).
        'appium:app': path.resolve(__dirname, 'hotel-qa-2.apk'),
        'appium:fullReset': true,

        'appium:appPackage': 'test.hotelqa.mobile',
        'appium:appActivity': 'test.hotelqa.mobile.MainActivity',

        'appium:newCommandTimeout': 300,
        'appium:uiautomator2ServerLaunchTimeout': 120000,
        'appium:uiautomator2ServerInstallTimeout': 120000,
        'appium:adbExecTimeout': 120000,
        'appium:androidInstallTimeout': 180000,
        'appium:autoGrantPermissions': true
    }],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 180000,
    connectionRetryCount: 3,

    services: ['appium'],
    framework: 'cucumber',

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: true
        }]
    ],

    cucumberOpts: {
        require: [
            './features/step_definitions/**/*.js',
            './features/support/hooks.js'
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        failAmbiguousDefinitions: true,
        name: [],
        snippets: true,
        source: true,
        strict: true,
        tags: '',
        timeout: 180000,
        ignoreUndefinedDefinitions: false
    },

    /** Captura de pantalla por cada paso de Cucumber para el reporte de Allure. */
    afterStep: async function (step, scenario, result) {
        try {
            await browser.takeScreenshot();
        } catch (e) {
            // una captura fallida nunca debe tumbar el escenario
        }
    }
};
