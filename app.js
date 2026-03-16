// app.js
const express = require("express");
const Database = require("better-sqlite3");

// Crear o abrir la base de datos productos.db
const db = new Database("./productos.db");

// Crear tabla productos si no existe
db.exec(`
CREATE TABLE IF NOT EXISTS productos(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    stock INTEGER NOT NULL,
    precio REAL NOT NULL
);
`);

// Insertar productos iniciales si la tabla está vacía
const count = db.prepare("SELECT COUNT(*) AS total FROM productos").get().total;

if (count === 0) {
    const insert = db.prepare("INSERT INTO productos (nombre, stock, precio) VALUES (?, ?, ?)");
    insert.run("Teclado", 10, 2500);
    insert.run("Mouse", 20, 1500);
    insert.run("Monitor", 5, 12000);
}

const app = express();
app.use(express.json());

// GET /productos -> devuelve todos los productos
app.get("/productos", (req, res) => {
    const productos = db.prepare("SELECT * FROM productos").all();
    res.json(productos);
});

// GET /productos/:id -> devuelve un producto por ID
app.get("/productos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const producto = db.prepare("SELECT * FROM productos WHERE id = ?").get(id);

    if (!producto) {
        return res.json({ mensaje: "Producto no encontrado" });
    }

    res.json(producto);
});

// Levantar servidor en puerto 3000
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));