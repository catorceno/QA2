/**
 * signupPage.js — Pantalla de registro de un nuevo usuario (SignupScreen).
 *
 * Reglas de la app relevadas del propio APK:
 *   usuario  -> ^[a-zA-Z0-9]{4,20}$
 *   clave    -> ^(?=.*[A-Z])(?=.*\d).{8,}$
 *   correo   -> ^[^\s@]+@[^\s@]+\.test$
 *
 * Los campos "Nombre completo" y "Correo electrónico" no exponen testID:
 * se los ubica por su posición dentro del grupo del formulario.
 */
const BasePage = require('./basePage');

class SignupPage extends BasePage {

    // 🔹 Selectores
    get grupoFormulario()  { return $('android=new UiSelector().resourceId("grupo-ficha-cliente")'); }
    get campoNombre()      { return $('(//*[@resource-id="grupo-ficha-cliente"]//android.widget.EditText)[1]'); }
    get campoCorreo()      { return $('(//*[@resource-id="grupo-ficha-cliente"]//android.widget.EditText)[2]'); }
    get campoUsuario()     { return $('android=new UiSelector().resourceId("alta-nombre-de-cuenta")'); }
    get campoClave()       { return $('android=new UiSelector().resourceId("alta-clave-nueva")'); }
    get campoConfirmar()   { return $('android=new UiSelector().resourceId("casilla-clave-confirmacion")'); }
    get selectorTipo()     { return $('android=new UiSelector().resourceId("selector-tipo-alta")'); }
    get casillaTerminos()  { return $('~Marcar conformidad con las reglas'); }
    get botonCrearCuenta() { return $('~Guardar mi cuenta nueva'); }
    get enlaceLogin()      { return $('android=new UiSelector().resourceId("registro-ya-soy-cliente")'); }

    opcionDeLista(texto)   { return $(`android=new UiSelector().text("${texto}")`); }
    get primeraOpcion()    { return $('//*[@resource-id="lamina-inferior-rotulo"]/following::android.widget.Button[1]'); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.grupoFormulario);
        return this.grupoFormulario.isDisplayed();
    }

    /** Despliega "Tipo de usuario" y elige una opción por su texto visible. */
    async elegirTipoDeUsuario(tipo = 'Frecuente') {
        await this.click(this.selectorTipo);
        const opcion = this.opcionDeLista(tipo);
        if (await this.existe(opcion, 8000)) {
            await opcion.click();
        } else {
            // Respaldo: si la etiqueta cambió, se toma la primera opción de la lámina
            await this.click(this.primeraOpcion);
        }
        await this.captura('Tipo de usuario seleccionado');
    }

    /**
     * Completa el alta de un usuario nuevo.
     * @returns {{usuario:string, correo:string, nombre:string, clave:string}}
     */
    async registrarUsuario({ nombre, usuario, correo, clave, tipo = 'Frecuente' }) {
        await this.estaVisible();
        await this.escribir(this.campoNombre, nombre);
        await this.escribir(this.campoCorreo, correo);
        await this.escribir(this.campoUsuario, usuario);
        await this.escribir(this.campoClave, clave);
        await this.escribir(this.campoConfirmar, clave);
        await this.elegirTipoDeUsuario(tipo);
        await this.click(this.casillaTerminos);
        await this.captura('Formulario de registro completo');
        await this.click(this.botonCrearCuenta);
        return { nombre, usuario, correo, clave };
    }
}

module.exports = new SignupPage();
