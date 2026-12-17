import Page from './page.js';

/**
 * Ficha de detalle de un producto.
 */
class FichaProductoPage extends Page {

    get encabezado() {
        return $('android=new UiSelector().resourceId("encabezado-seccion")');
    }

    get referencia() {
        return $('android=new UiSelector().resourceId("producto-referencia")');
    }

    get nombre() {
        return $('android=new UiSelector().resourceId("ficha-nombre")');
    }

    get botonAgregarAlCarrito() {
        return $('~Añadir al carrito');
    }

    get botonIrAlCarrito() {
        return $('android=new UiSelector().resourceId("abrir-carrito-desde-ficha")');
    }

    get botonAumentarCantidad() {
        return $('~Aumentar cantidad');
    }

    get botonDisminuirCantidad() {
        return $('~Disminuir cantidad');
    }

    get botonVolver() {
        return $('~Navegar hacia atrás');
    }

    async obtenerNombreProducto() {
        return this.obtenerTexto(this.nombre);
    }

    async obtenerReferencia() {
        return this.obtenerTexto(this.referencia);
    }

    async agregarAlCarrito() {
        await this.tocar(this.botonAgregarAlCarrito);
    }

    async irAlCarrito() {
        await this.tocar(this.botonIrAlCarrito);
    }
}

export default new FichaProductoPage();
