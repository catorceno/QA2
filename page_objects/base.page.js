/**
 * BasePage — utilidades de localización compartidas por todos los page objects.
 *
 * La app Tienda QA está hecha en React Native. Sus elementos exponen:
 *   - testID             -> resource-id  (puede o no traer el prefijo del paquete)
 *   - accessibilityLabel -> content-desc (se busca con "~")
 * Algunos elementos no tienen ninguno de los dos: para esos se usa el texto visible.
 */
class BasePage {

    /** Busca por resource-id (testID). Tolera el prefijo "paquete:id/" si existiera. */
    porId(id) {
        return $(`android=new UiSelector().resourceIdMatches(".*${id}$")`);
    }

    /** Busca por content-desc (accessibilityLabel). */
    porDescripcion(descripcion) {
        return $(`~${descripcion}`);
    }

    /** Busca por texto exacto visible. */
    porTexto(texto) {
        return $(`android=new UiSelector().text("${texto}")`);
    }

    /** Los Button de la app son un Pressable que envuelve a un Text: devuelve el contenedor clickeable. */
    botonPorTexto(texto) {
        return $(`//android.widget.TextView[@text="${texto}"]/..`);
    }

    /** Campo de contraseña: el EditText marcado como password. Índice 1 = el primero. */
    campoClave(instancia = 1) {
        return $(`(//android.widget.EditText[@password="true"])[${instancia}]`);
    }

    async esperarVisible(elemento, timeout = 20000) {
        await elemento.waitForDisplayed({ timeout });
        return elemento;
    }

    async escribir(elemento, texto) {
        await this.esperarVisible(elemento);
        await elemento.clearValue();
        await elemento.setValue(texto);
    }

    async tocar(elemento) {
        await this.esperarVisible(elemento);
        await elemento.click();
    }

    async estaVisible(elemento, timeout = 5000) {
        try {
            await elemento.waitForDisplayed({ timeout });
            return true;
        } catch {
            return false;
        }
    }
}

module.exports = BasePage;
