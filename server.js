
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;
const NOMBRE_ALUMNO = process.env.NOMBRE_ALUMNO || "Estudiante CECyTEH";

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Mi aplicación en la nube</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f1f1f1;
                    text-align: center;
                    padding: 40px 20px;
                }

                main {
                    max-width: 600px;
                    margin: auto;
                    background: white;
                    padding: 30px;
                    border-radius: 12px;
                    box-shadow: 0 4px 12px #0002;
                }

                h1 {
                    color: #222;
                }

                a {
                    display: inline-block;
                    margin-top: 20px;
                    color: white;
                    background: #222;
                    padding: 12px 20px;
                    border-radius: 8px;
                    text-decoration: none;
                }
            </style>
        </head>
        <body>
            <main>
                <h1>Mi aplicación web</h1>
                <h2>Bienvenido, ${NOMBRE_ALUMNO}</h2>
                <p>Esta aplicación fue desarrollada con Node.js y Express.</p>
                <p>Actualmente está preparada para publicarse en la nube.</p>
                <a href="/salud">Consultar estado del servidor</a>
            </main>
        </body>
        </html>
    `);
});

app.get("/salud", (req, res) => {
    res.json({
        estado: "ok",
        mensaje: "Servidor activo",
        puerto: PORT
    });
});

app.listen(PORT, () => {
    console.log(`Servidor activo en el puerto ${PORT}`);
});