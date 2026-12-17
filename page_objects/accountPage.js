/**
 * accountPage.js — Pestaña "Cuenta" / Acerca de (AboutScreen).
 * Se usa para cerrar sesión entre escenarios y, si hace falta,
 * para restablecer los datos de prueba de la app.
 */
const BasePage = require('./basePage');

class AccountPage extends BasePage {

    // 🔹 Selectores
    get datosIniciales() { return $('android=new UiSelector().resourceId("perfil-datos-iniciales")'); }
    get categoria()      { return $('android=new UiSelector().resourceId("perfil-categoria-huesped")'); }
    get cupoMaximo()     { return $('android=new UiSelector().resourceId("perfil-cupo-maximo")'); }
    get cerrarSesion()   { return $('android=new UiSelector().resourceId("cuenta-desconectar")'); }
    get usuarioEnUso()   { return $('android=new UiSelector().resourceId("cuenta-en-uso")'); }

    async cerrarLaSesion() {
        await this.click(this.cerrarSesion);
        await driver.pause(1000);
    }
}

module.exports = new AccountPage();
