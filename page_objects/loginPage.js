/**
 * loginPage.js — Pantalla de inicio de sesión (LoginScreen).
 *
 * Nota de selectores: el campo "Usuario" de esta app NO expone testID,
 * por eso se lo ubica como el primer EditText dentro del bloque de acceso.
 */
const BasePage = require('./basePage');

class LoginPage extends BasePage {

    // 🔹 Selectores
    get tituloCabecera()    { return $('android=new UiSelector().resourceId("cabecera-hotel-texto")'); }
    get bloqueAcceso()      { return $('android=new UiSelector().resourceId("bloque-acceso-huesped")'); }
    get campoUsuario()      { return $('(//*[@resource-id="bloque-acceso-huesped"]//android.widget.EditText)[1]'); }
    get campoClave()        { return $('android=new UiSelector().resourceId("casilla-clave-hotel")'); }
    get botonIngresar()     { return $('~Iniciar mi sesión en recepción'); }
    get enlaceRegistrarse() { return $('~Regístrese'); }
    get mensajeRechazo()    { return $('android=new UiSelector().resourceId("rechazo-credenciales")'); }

    // 🔹 Métodos de acción
    async estaVisible() {
        await this.esperarVisible(this.bloqueAcceso);
        return this.bloqueAcceso.isDisplayed();
    }

    async ingresarCredenciales(usuario, clave) {
        await this.escribir(this.campoUsuario, usuario);
        await this.escribir(this.campoClave, clave);
        await this.captura(`Credenciales cargadas - usuario ${usuario}`);
    }

    async presionarIngresar() {
        await this.click(this.botonIngresar);
    }

    /** Login completo en un solo paso, reutilizable por los demás incisos. */
    async iniciarSesion(usuario, clave) {
        await this.estaVisible();
        await this.ingresarCredenciales(usuario, clave);
        await this.presionarIngresar();
    }

    async irAlRegistro() {
        await this.click(this.enlaceRegistrarse);
    }

    async textoDeRechazo() {
        if (await this.existe(this.mensajeRechazo, 8000)) {
            return this.texto(this.mensajeRechazo);
        }
        // Respaldo: la app también muestra el error en una franja temporal
        const franja = $('android=new UiSelector().resourceId("franja-mensaje-temporal")');
        if (await this.existe(franja, 5000)) return this.texto(franja);
        const recuadro = $('android=new UiSelector().resourceId("recuadro-problema")');
        if (await this.existe(recuadro, 5000)) return this.texto(recuadro);
        return '';
    }
}

module.exports = new LoginPage();
