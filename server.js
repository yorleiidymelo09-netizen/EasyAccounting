
const http = require("http");
const crypto = require("crypto");
const db = require("./db");

const PUERTO = process.env.PORT || 3000;

function protegerContrasena(contrasena, sal) {
    return crypto.scryptSync(contrasena, sal, 64);
}

function responder(res, codigo, datos) {
    res.writeHead(codigo, {
        "Content-Type": "application/json; charset=utf-8"
    });
    res.end(JSON.stringify(datos));
}

const servidor = http.createServer((req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }
    if (req.method === "GET") {
        const fs = require("fs");
        const path = require("path");
        const ruta = req.url.split("?")[0];

        const archivos = [
            "index.html",
            "registro.html",
            "dashboard.html",
            "usuarios.html",
            "clientes.html",
            "movimientos.html",
            "reportes.html",
            "facturas.html",
            "configuracion.html",
            "error.html",
            "styles.css",
            "script.js",
            "img/logo.png",
            "img/logo-grande.png"
        ];

        const archivo = ruta === "/"
            ? "index.html" : ruta.slice(1);

        if (!archivos.includes(archivo)) {
            return responder(res, 404, {
                error: "Archivo no encontrado"
            });
        }

        const tipos = {
            ".html": "text/html; charset=utf-8",
            ".css": "text/css",
            ".js": "application/javascript",
            ".png": "image/png"
        };

        return fs.readFile(
            path.join(__dirname, archivo),
            (error, datos) => {
                if (error) {
                    return responder(res, 404, {
                        error: "Archivo no encontrado"
                    });
                }

                res.writeHead(200, {
                    "Content-Type": tipos[path.extname(archivo)]
                });
                res.end(datos);
            }
        );
    }
    if (
        req.method !== "POST" ||
        !["/registro", "/login"].includes(req.url)
    ) {
        return responder(res, 404, {
            error: "Ruta no encontrada"
        });
    }

    let cuerpo = "";

    req.on("data", fragmento => {
        cuerpo += fragmento;

        if (cuerpo.length > 10000) {
            req.destroy();
        }
    });

    req.on("end", async () => {

        let datos;

        try {
            datos = JSON.parse(cuerpo);
        } catch {
            return responder(res, 400, {
                error: "Los datos deben estar en formato JSON"
            });
        }

        const { usuario, contrasena, nombre } = datos || {};

        if (
            typeof usuario !== "string" ||
            typeof contrasena !== "string" ||
            !usuario.trim() ||
            !contrasena
        ) {
            return responder(res, 400, {
                error: "Debes ingresar correo y contraseña"
            });
        }

        const correo = usuario.trim().toLowerCase();

        try {

            // REGISTRO DE USUARIOS EN MYSQL

            if (req.url === "/registro") {

                if (
                    typeof nombre !== "string" ||
                    !nombre.trim() ||
                    nombre.trim().length > 100 ||
                    correo.length > 100 ||
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ||
                    contrasena.length < 8
                ) {
                    return responder(res, 400, {
                        error: "Verifica los datos del registro"
                    });
                }

                const [existentes] = await db.execute(
                    "SELECT id_usuario FROM usuarios WHERE correo = ?",
                    [correo]
                );

                if (existentes.length > 0) {
                    return responder(res, 409, {
                        error: "El correo ya está registrado"
                    });
                }

                const sal = crypto.randomBytes(16).toString("hex");

                const hash = protegerContrasena(
                    contrasena,
                    sal
                ).toString("hex");

                const claveProtegida = sal + ":" + hash;

                await db.execute(
                    "INSERT INTO usuarios (nombre, correo, `contraseña`, rol) VALUES (?, ?, ?, ?)",
                    [nombre.trim(), correo, claveProtegida, "empleado"]
                );

                return responder(res, 201, {
                    mensaje: "Usuario registrado correctamente en MySQL"
                });
            }

            // INICIO DE SESION CON MYSQL

            const [filas] = await db.execute(
                "SELECT id_usuario, nombre, correo, `contraseña`, rol FROM usuarios WHERE correo = ?",
                [correo]
            );

            if (filas.length === 0) {
                return responder(res, 401, {
                    error: "Correo o contraseña incorrectos"
                });
            }

            const registrado = filas[0];

            const [sal, hashGuardado] =
                String(registrado["contraseña"]).split(":");

            if (
                !sal ||
                !hashGuardado ||
                !/^[a-f0-9]{128}$/i.test(hashGuardado)
            ) {
                return responder(res, 401, {
                    error: "Correo o contraseña incorrectos"
                });
            }

            const hashIngresado = protegerContrasena(
                contrasena,
                sal
            );

            const hashOriginal = Buffer.from(
                hashGuardado,
                "hex"
            );

            if (!crypto.timingSafeEqual(
                hashIngresado,
                hashOriginal
            )) {
                return responder(res, 401, {
                    error: "Correo o contraseña incorrectos"
                });
            }

            return responder(res, 200, {
                mensaje: "Autenticación satisfactoria",
                usuario: {
                    id: registrado.id_usuario,
                    nombre: registrado.nombre,
                    correo: registrado.correo,
                    rol: registrado.rol
                }
            });

        } catch (error) {

            console.error("Error de base de datos:", error.code);

            if (error.code === "ER_DUP_ENTRY") {
                return responder(res, 409, {
                    error: "El correo ya está registrado"
                });
            }

            return responder(res, 500, {
                error: "Error interno del servidor"
            });
        }
    });
});

servidor.listen(PUERTO, () => {
    console.log(`Servidor iniciado en http://localhost:${PUERTO}`);
});
