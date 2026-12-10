/**
 * Clase base del patrón Page Object Model.
 * Centraliza las acciones comunes a todas las pantallas.
 */
export default class Page {

    get tiempoEspera() {
        return 20000;
    }

    async esperarVisible(elemento, timeout = this.tiempoEspera) {
        await elemento.waitForDisplayed({ timeout });
        return elemento;
    }

    async escribir(elemento, texto) {
        await this.esperarVisible(elemento);
        await elemento.click();
        await elemento.clearValue();
        await elemento.setValue(texto);
    }

    async tocar(elemento) {
        await this.esperarVisible(elemento);
        await elemento.click();
    }

    async obtenerTexto(elemento) {
        await this.esperarVisible(elemento);
        return elemento.getText();
    }

    async estaVisible(elemento, timeout = this.tiempoEspera) {
        return elemento.isDisplayed({ timeout });
    }
}
