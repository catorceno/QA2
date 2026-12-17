Feature: Inciso 2 - Reserva de una habitación por 6 noches

  Como huésped registrado del hotel
  Quiero ver el detalle de una habitación y reservarla por 6 noches
  Para asegurar mi estadía y verificarla en mis reservas

  @inciso2
  Scenario: Reservar una habitación por 6 noches e inmediatamente verificar la reserva
    Given Que ingreso a la aplicación con el usuario "dchoque" y la clave "Huesped123!"
    When Abro el detalle de la primera habitación disponible
    Then Debería ver los datos de la habitación en su detalle
    When Reservo la habitación por 6 noches a nombre de "Daniel Choque" con el correo "dchoque@hotel.test"
    Then La reserva debería confirmarse por 6 noches
    When Voy a la sección de mis reservas
    Then Debería ver la reserva de la habitación por 6 noches en estado "Confirmada"
