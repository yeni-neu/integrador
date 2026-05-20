const express = require("express");
const fs = require("fs");

const app = express();

const PORT = 3000;

const citiesData = fs.readFileSync("./cities.json", "utf-8");
const data = JSON.parse(citiesData);
const localidades = data.localidades;

app.get("/", (req, res) => {

    res.status(200).json({
        status: 200,
        message: "API de localidades de Buenos Aires",
        endpoints: {
            "GET /localidades": "Lista todas las localidades",
            "GET /localidades/:id": "Busca una localidad por ID",
            "GET /localidades/buscar?nombre=": "Busca localidades por nombre"
        }
    });

});

app.get("/localidades", (req, res) => {

    res.status(200).json({
        status: 200,
        message: "Listado de localidades",
        data: localidades
    });

});

app.get("/localidades/buscar", (req, res) => {

    const nombre = req.query.nombre;

    const resultado = localidades.filter(
        loc => loc.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    if (resultado.length === 0) {

        return res.status(404).json({
            status: 404,
            message: "No se encontraron localidades",
            data: null
        });

    }

    res.status(200).json({
        status: 200,
        message: "Localidades encontradas",
        data: resultado
    });

});

app.get("/localidades/:id", (req, res) => {

    const id = req.params.id;

    const localidad = localidades.find(
        loc => loc.id === id
    );

    if (!localidad) {

        return res.status(404).json({
            status: 404,
            message: "Localidad no encontrada",
            data: null
        });

    }

    res.status(200).json({
        status: 200,
        message: "Localidad encontrada",
        data: localidad
    });

});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});