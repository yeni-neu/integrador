const express = require("express");

const app = express();

const PORT = 3000;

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

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});