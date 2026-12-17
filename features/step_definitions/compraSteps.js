import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from 'expect-webdriverio';
import LoginPage from '../../pageObjects/loginPage.js';
import CatalogoPage from '../../pageObjects/catalogoPage.js';
import FichaProductoPage from '../../pageObjects/fichaProductoPage.js';

Given(
    'que ingreso a la aplicación con el usuario {string} y la contraseña {string}',
    async (usuario, contrasena) => {
        await LoginPage.iniciarSesion(usuario, contrasena);
        await expect(CatalogoPage.encabezado).toBeDisplayed();
        await expect(CatalogoPage.encabezado).toHaveText('Catálogo');
    },
);

When('abro la ficha del producto {string}', async (codigo) => {
    await CatalogoPage.abrirFichaProducto(codigo);
});

Then('debería ver la ficha del producto {string}', async (nombreEsperado) => {
    await expect(FichaProductoPage.encabezado).toHaveText('Ficha de producto');
    await expect(FichaProductoPage.nombre).toHaveText(nombreEsperado);
});

Then('la referencia mostrada debería ser {string}', async (referenciaEsperada) => {
    await expect(FichaProductoPage.referencia).toHaveText(referenciaEsperada);
});

When('agrego el producto al carrito', async () => {
    await FichaProductoPage.agregarAlCarrito();
});

When('voy al carrito de compra', async () => {
    await FichaProductoPage.irAlCarrito();
});

Then('debería ver disponible el acceso al carrito', async () => {
    await expect(FichaProductoPage.botonIrAlCarrito).toBeDisplayed();
});
