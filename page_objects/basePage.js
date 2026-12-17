/**
 * basePage.js
 * Clase base del patrón Page Object Model.
 * Todas las páginas heredan de aquí los métodos comunes de espera,
 * escritura, scroll y captura de pantalla para el reporte de Allure.
 */
const allureReporter = require('@wdio/allure-reporter').default;

class BasePage {

    // ---------- Esperas ----------
    async esperarVisible(elemento, timeout = 20000) {
        await elemento.waitForDisplayed({
            timeout,
            timeoutMsg: `El elemento no se mostró luego de ${timeout} ms`
        });
        return elemento;
    }

    async existe(elemento, timeout = 5000) {
        try {
            await elemento.waitForDisplayed({ timeout });
            return true;
        } catch (e) {
            return false;
        }
    }

    // ---------- Acciones ----------
    async click(elemento) {
        await this.esperarVisible(elemento);
        await elemento.click();
    }

    async escribir(elemento, texto) {
        await this.esperarVisible(elemento);
        await elemento.clearValue();
        await elemento.setValue(texto);
        await driver.hideKeyboard().catch(() => {});
    }

    async texto(elemento) {
        await this.esperarVisible(elemento);
        return (await elemento.getText()).trim();
    }

    // ---------- Scroll ----------
    /** Hace scroll dentro de la vista hasta encontrar un testID (resource-id). */
    async scrollHastaTestId(testId) {
        return $(
            'android=new UiScrollable(new UiSelector().scrollable(true))' +
            `.scrollIntoView(new UiSelector().resourceId("${testId}"))`
        );
    }

    /** Hace scroll dentro de la vista hasta encontrar un texto. */
    async scrollHastaTexto(texto) {
        return $(
            'android=new UiScrollable(new UiSelector().scrollable(true))' +
            `.scrollIntoView(new UiSelector().textContains("${texto}"))`
        );
    }

    // ---------- Reporte ----------
    /** Adjunta una captura de pantalla al reporte de Allure. */
    async captura(nombre) {
        const png = await driver.takeScreenshot();
        allureReporter.addAttachment(nombre, Buffer.from(png, 'base64'), 'image/png');
    }
}

module.exports = BasePage;
