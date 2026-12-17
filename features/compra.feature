# language: es
@inciso2
Característica: Compra de un producto por un cliente registrado
  Como cliente con cuenta en la tienda
  Quiero ingresar, revisar un producto y agregarlo al carrito
  Para completar mi pedido

  Antecedentes:
    Dado que ingreso a la aplicación con el usuario "cnueva" y la contraseña "Tienda123!"

  @inciso2 @compra
  Escenario: Ver la ficha de un producto desde el catálogo
    Cuando abro la ficha del producto "PR001"
    Entonces debería ver la ficha del producto "Taza térmica Aurora"
    Y la referencia mostrada debería ser "PR001"

  @inciso2 @compra
  Escenario: Agregar un producto al carrito desde su ficha
    Cuando abro la ficha del producto "PR001"
    Y agrego el producto al carrito
    Entonces debería ver disponible el acceso al carrito

  # PENDIENTE: continuar y confirmar el pedido con 5 días de fecha de
  # entrega. Faltan los selectores de las pantallas de carrito,
  # resumen del pedido y confirmación.
