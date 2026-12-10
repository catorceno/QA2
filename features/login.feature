# language: es
@inciso1
Característica: Ingreso a la aplicación Tienda QA
  Como cliente de la tienda
  Quiero iniciar sesión con mis credenciales
  Para acceder al catálogo de productos

  Antecedentes:
    Dado que estoy en la pantalla de ingreso

  @inciso1 @login @positivo
  Escenario: Ingreso exitoso con credenciales válidas
    Cuando ingreso el usuario "cnueva" y la contraseña "Tienda123!"
    Y presiono el botón Ingresar
    Entonces debería ver la pantalla de catálogo

  @inciso1 @login @negativo
  Escenario: Ingreso fallido por contraseña incorrecta
    Cuando ingreso el usuario "cnueva" y la contraseña "Clave123"
    Y presiono el botón Ingresar
    Entonces debería ver el mensaje de error "Usuario o contraseña incorrectos."
    Y debería permanecer en la pantalla de ingreso

  @inciso1 @login @negativo
  Escenario: Ingreso rechazado por cuenta bloqueada
    Cuando ingreso el usuario "bloqueado" y la contraseña "Tienda123!"
    Y presiono el botón Ingresar
    Entonces debería ver el mensaje de error "Su cuenta está bloqueada. Comuníquese con atención al cliente."
    Y debería permanecer en la pantalla de ingreso
