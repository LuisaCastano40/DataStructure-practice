// Dado un array de vuelos, filtra los que:
   // - Salen en las próximas 24 horas
   // - Tienen asientos disponibles
   // - El precio está dentro del presupuesto del usuario
   
   const flights = [
     { id: 1, departure: '2024-11-25T10:00:00Z', availableSeats: 5, price: 300 },
     { id: 2, departure: '2024-11-26T15:00:00Z', availableSeats: 0, price: 250 },
     // ... más vuelos
   ];