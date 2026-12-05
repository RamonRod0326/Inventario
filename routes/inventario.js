const express = require('express');
const router = express.Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let siguienteId = 4;
const tipos = ["ARMA", "ARMADURA", "CONSUMIBLE"];

// agregar objeto
router.post('/', (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (!nombre) {
        return res.status(400).json({ mensaje: "Falta el nombre del objeto" });
    }

    if (!tipos.includes(tipo)) {
        return res.status(400).json({ mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (cantidad === undefined || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser mayor a cero" });
    }

    if (valor === undefined || valor < 0) {
        return res.status(400).json({ mensaje: "El valor no puede ser negativo" });
    }

    const objeto = {
        id: siguienteId,
        nombre: nombre,
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    };
    siguienteId++;

    inventario.push(objeto);
    res.status(201).json(objeto);
});

// ver inventario
router.get('/', (req, res) => {
    res.json(inventario);
});

// usar objeto
router.put('/:id/usar', (req, res) => {
    const id = parseInt(req.params.id);
    const objeto = inventario.find(o => o.id === id);

    if (!objeto) {
        return res.status(404).json({ mensaje: "No se encontro el objeto" });
    }

    if (objeto.cantidad === 0) {
        return res.status(400).json({ mensaje: "No quedan unidades de este objeto" });
    }

    objeto.cantidad--;

    if (objeto.cantidad === 0) {
        inventario = inventario.filter(o => o.id !== id);
        return res.json({ mensaje: "Se uso el ultimo " + objeto.nombre + " y se elimino del inventario" });
    }

    res.json({ mensaje: "Se uso " + objeto.nombre, cantidad: objeto.cantidad });
});

module.exports = router;
