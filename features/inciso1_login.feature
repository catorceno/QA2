# language: es

@inciso1
Característica: Inciso 1 - Ingreso a la aplicación Tienda QA
  Como usuario registrado de la tienda
  Quiero ingresar con mis credenciales
  Para poder acceder al catálogo de productos

  Antecedentes:
    Dado que la aplicación está en la pantalla de ingreso

  @inciso1 @ingreso_exitoso
  Escenario: Ingreso con credenciales válidas
    Cuando ingreso el usuario "admin"
    Y ingreso la contraseña "Tienda123!"
    Y presiono el botón ingresar
    Entonces debería acceder al catálogo de productos

  @inciso1 @ingreso_fallido
  Esquema del escenario: Ingreso con credenciales inválidas
    Cuando ingreso el usuario "<usuario>"
    Y ingreso la contraseña "<contrasena>"
    Y presiono el botón ingresar
    Entonces debería ver el mensaje de error "<mensaje>"

    Ejemplos:
      | usuario   | contrasena  | mensaje                                                        |
      | admin     | Incorrecta1 | Usuario o contraseña incorrectos.                              |
      | inexiste  | Tienda123!  | Usuario o contraseña incorrectos.                              |
      | bloqueado | Tienda123!  | Su cuenta está bloqueada. Comuníquese con atención al cliente. |

  @inciso1 @campos_vacios
  Escenario: Ingreso sin completar las credenciales
    Cuando presiono el botón ingresar
    Entonces debería ver el mensaje de error "Ingrese usuario y contraseña."

  @inciso1 @navegacion
  Escenario: Acceso a la pantalla de registro desde el ingreso
    Cuando presiono el enlace para crear una cuenta
    Entonces debería ver el formulario de alta de cliente
