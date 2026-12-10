import Page from './page.js';

/**
 * Pantalla de catálogo, primera vista tras un ingreso exitoso.
 */
class CatalogoPage extends Page {

    get encabezado() {
        return $('android=new UiSelector().resourceId("encabezado-seccion")');
    }

    get buscador() {
        return $('~Buscar por código, nombre o marca');
    }

    get bloqueCriterios() {
        return $('android=new UiSelector().resourceId("bloque-criterios")');
    }

    get pestanaProductos() {
        return $('~Productos');
    }

    get pestanaCarrito() {
        return $('~Carrito');
    }

    get pestanaPedidos() {
        return $('~Pedidos');
    }

    get pestanaCuenta() {
        return $('~Cuenta');
    }

    async obtenerTituloSeccion() {
        return this.obtenerTexto(this.encabezado);
    }
}

export default new CatalogoPage();
