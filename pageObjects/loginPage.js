import Page from './page.js';

/**
 * Pantalla de ingreso de la aplicación Tienda QA.
 */
class LoginPage extends Page {

    get campoUsuario() {
        return $('~Usuario para ingresar');
    }

    get campoContrasena() {
        // El campo no expone resource-id ni content-desc; se identifica
        // por ser el único EditText de tipo contraseña del formulario.
        return $('//android.widget.EditText[@password="true"]');
    }

    get botonIngresar() {
        return $('android=new UiSelector().resourceId("enviar-credenciales")');
    }

    get botonCrearCuenta() {
        return $('~Crear una cuenta');
    }

    get mensajeError() {
        return $('android=new UiSelector().resourceId("mensaje-error-ingreso")');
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
        return this.obtenerTexto(this.mensajeError);
    }
}

export default new LoginPage();
