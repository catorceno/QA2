/**
 * Configuración para ejecutar las pruebas en BrowserStack App Automate.
 * Uso local:
 *   $env:BROWSERSTACK_USERNAME="tu_usuario"
 *   $env:BROWSERSTACK_ACCESS_KEY="tu_access_key"
 *   $env:BROWSERSTACK_APP_ID="bs://xxxxxxxxxxxx"
 *   npx wdio run wdio.bs.conf.js --cucumberOpts.tags "@inciso1"
 */
exports.config = {
    runner: 'local',

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    hostname: 'hub.browserstack.com',

    specs: ['./features/**/*.feature'],
    exclude: [],

    services: [
        ['browserstack', {
            app: process.env.BROWSERSTACK_APP_ID,
            buildIdentifier: process.env.BUILD_NUMBER ? `#${process.env.BUILD_NUMBER}` : undefined,
        }],
    ],

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300,
        'appium:disableWindowAnimation': true,
        'appium:settings[waitForIdleTimeout]': 100,
        'appium:settings[actionAcknowledgmentTimeout]': 100,
        'appium:settings[waitForSelectorTimeout]': 0,
        'bstack:options': {
            deviceName: 'Google Pixel 8',
            platformVersion: '14.0',
            projectName: 'Examen Final QA2',
            buildName: 'Tienda QA - Pruebas automatizadas',
            sessionName: 'Suite Tienda QA',
            debug: true,
            networkLogs: true,
            appiumVersion: '2.6.0',
        },
    }],

    maxInstances: 1,
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 20000,
    connectionRetryTimeout: 180000,
    connectionRetryCount: 3,

    framework: 'cucumber',

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: false,
            useCucumberStepReporter: true,
        }],
    ],

    cucumberOpts: {
        require: ['./features/step_definitions/*.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        name: [],
        snippets: true,
        source: true,
        strict: false,
        tags: '',
        timeout: 300000,
        ignoreUndefinedDefinitions: false,
    },

    afterStep: async function (step, scenario, result, context) {
        // Adjunta una captura de pantalla a cada paso del reporte de Allure.
        await browser.takeScreenshot();
    },
};
