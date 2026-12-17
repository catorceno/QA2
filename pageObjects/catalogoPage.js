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

    /**
     * Tarjeta de un producto del listado, identificada por su código.
     * La descripción accesible incluye precio y stock, que cambian, por eso
     * se busca solo por el prefijo del código.
     */
    tarjetaProducto(codigo) {
        return $(`android=new UiSelector().descriptionStartsWith("${codigo}")`);
    }

    async obtenerTituloSeccion() {
        return this.obtenerTexto(this.encabezado);
    }

    async abrirFichaProducto(codigo) {
        await this.tocar(this.tarjetaProducto(codigo));
    }
}

export default new CatalogoPage();
