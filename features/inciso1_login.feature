Feature: Inciso 1 - Acceso a la aplicación Hotel QA

  Como huésped registrado del hotel
  Quiero iniciar sesión en la aplicación
  Para poder consultar y reservar habitaciones

  @inciso1
  Scenario: Ingresar a la aplicación con credenciales válidas
    Given Que estoy en la pantalla de inicio de sesión
    When Ingreso el usuario "dchoque" y la clave "Huesped123!"
    And Presiono el botón de ingresar
    Then Debería ver la pantalla de habitaciones

  @inciso1 @negativo
  Scenario: Rechazar el acceso con credenciales inválidas
    Given Que estoy en la pantalla de inicio de sesión
    When Ingreso el usuario "dchoque" y la clave "ClaveMala9"
    And Presiono el botón de ingresar
    Then Debería ver un mensaje de credenciales rechazadas
