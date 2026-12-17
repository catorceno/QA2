const BasePage = require('./base.page');

/**
 * LoginPage — pantalla de ingreso de Tienda QA.
 *
 * Selectores extraídos del APK:
 *   formulario-ingreso      (testID)
 *   "Usuario para ingresar" (content-desc)
 *   contraseña              -> sin testID ni content-desc: se ubica por password=true
 *   enviar-credenciales     (testID)
 *   enlace-nueva-cuenta     (testID)
 *   mensaje-error-ingreso   (testID)
 */
class LoginPage extends BasePage {

    get formulario()        { return this.porId('formulario-ingreso'); }
    get campoUsuario()      { return this.porDescripcion('Usuario para ingresar'); }
    get campoContrasena()   { return this.campoClave(1); }
    get botonIngresar()     { return this.porId('enviar-credenciales'); }
    get enlaceCrearCuenta() { return this.porId('enlace-nueva-cuenta'); }
    get mensajeError()      { return this.porId('mensaje-error-ingreso'); }

    // Elementos de la pantalla siguiente, para verificar el ingreso exitoso
    get pestanaCatalogo()   { return this.porId('pestana-productos'); }
    get encabezadoSeccion() { return this.porId('encabezado-seccion'); }

    // Elementos para cerrar una sesión que haya quedado abierta
    get pestanaAcercaDe()   { return this.botonPorTexto('Acerca de'); }
    get botonCerrarSesion() { return this.porId('salir-de-cuenta'); }
    get botonConfirmarModal() { return this.porId('modal-confirmar'); }

    /** Deja la app en la pantalla de ingreso, cerrando sesión si hubiera una activa. */
    async irAPantallaDeIngreso() {
        if (await this.estaVisible(this.formulario, 8000)) return;

        if (await this.estaVisible(this.pestanaAcercaDe, 5000)) {
            await this.tocar(this.pestanaAcercaDe);
            await this.tocar(this.botonCerrarSesion);
            if (await this.estaVisible(this.botonConfirmarModal, 3000)) {
                await this.tocar(this.botonConfirmarModal);
            }
        }
        await this.esperarVisible(this.formulario);
    }

    async ingresarUsuario(usuario) {
        await this.escribir(this.campoUsuario, usuario);
    }

    async ingresarContrasena(contrasena) {
        await this.escribir(this.campoContrasena, contrasena);
    }

    async presionarIngresar() {
        await this.tocar(this.botonIngresar);
    }

    async iniciarSesion(usuario, contrasena) {
        await this.ingresarUsuario(usuario);
        await this.ingresarContrasena(contrasena);
        await this.presionarIngresar();
    }

    async obtenerMensajeError() {
        await this.esperarVisible(this.mensajeError);
        return this.mensajeError.getText();
    }
}

module.exports = new LoginPage();
