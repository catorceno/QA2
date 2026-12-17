Feature: Inciso 3 - Registro de usuario y reserva de una habitación por 2 noches

  Como visitante nuevo del hotel
  Quiero registrarme, ver el detalle de una habitación y reservarla por 2 noches
  Para tener mi propia cuenta y verificar mi reserva

  @inciso3
  Scenario: Registrar un usuario nuevo y reservar una habitación por 2 noches
    Given Que estoy en la pantalla de inicio de sesión
    When Voy al formulario de registro de un nuevo usuario
    And Registro un usuario nuevo con nombre completo "Camila Catorceno" y clave "Qa2Examen1"
    Then Debería volver a la pantalla de inicio de sesión
    When Ingreso con el usuario recién registrado
    Then Debería ver la pantalla de habitaciones
    When Abro el detalle de la primera habitación disponible
    Then Debería ver los datos de la habitación en su detalle
    When Reservo la habitación por 1 noches a nombre de "Camila Catorceno" con el correo del usuario registrado
    Then La reserva debería confirmarse por 1 noches
    When Voy a la sección de mis reservas
    Then Debería ver la reserva de la habitación por 1 noches en estado "Confirmada"
