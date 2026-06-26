const express = require("express");

const app = express();

app.use(express.json());

// Base de datos temporal
let vehiculos = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla",
    anio: 2024,
    precio: 95000000
  },
  {
    id: 2,
    marca: "Mazda",
    modelo: "CX-30",
    anio: 2024,
    precio: 120000000
  }
];

// Obtener todos los vehículos
app.get("/vehiculos", (req, res) => {
  res.json(vehiculos);
});

// Obtener vehículo por ID
app.get("/vehiculos/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const vehiculo = vehiculos.find(v => v.id === id);

  if (vehiculo) {
    res.json(vehiculo);
  } else {
    res.status(404).json({
      mensaje: "Vehículo no encontrado"
    });
  }

});

// Registrar vehículo
app.post("/vehiculos", (req, res) => {

  const nuevoVehiculo = req.body;

  vehiculos.push(nuevoVehiculo);

  res.json({
    mensaje: "Vehículo registrado correctamente"
  });

});

// Eliminar vehículo
app.delete("/vehiculos/:id", (req, res) => {

  const id = parseInt(req.params.id);

  vehiculos = vehiculos.filter(v => v.id !== id);

  res.json({
    mensaje: "Vehículo eliminado correctamente"
  });

});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});