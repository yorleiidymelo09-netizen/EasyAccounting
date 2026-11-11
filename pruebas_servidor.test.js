
const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

let servidor;

test.before(async () => {
    servidor = spawn(process.execPath, ["server.js"]);

    await new Promise((resolve, reject) => {
        servidor.stdout.once("data", resolve);
        servidor.once("error", reject);
        servidor.once("exit", () =>
            reject(new Error("El servidor se cerró"))
        );
    });
});

test.after(() => {
    if (servidor) servidor.kill();
});

async function enviar(ruta, datos) {
    const respuesta = await fetch(
        "http://localhost:3000" + ruta,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );

    return respuesta.status;
}

test("Registro correcto de usuario", async () => {
    const estado = await enviar("/registro", {
        usuario: "prueba_sena",
        contrasena: "Clave123"
    });
    assert.equal(estado, 201);
});

test("Usuario duplicado", async () => {
    const estado = await enviar("/registro", {
        usuario: "prueba_sena",
        contrasena: "Clave123"
    });
    assert.equal(estado, 409);
});

test("Registro con campos vacíos", async () => {
    const estado = await enviar("/registro", {
        usuario: "",
        contrasena: ""
    });
    assert.equal(estado, 400);
});

test("Inicio de sesión correcto", async () => {
    const estado = await enviar("/login", {
        usuario: "prueba_sena",
        contrasena: "Clave123"
    });
    assert.equal(estado, 200);
});

test("Contraseña incorrecta", async () => {
    const estado = await enviar("/login", {
        usuario: "prueba_sena",
        contrasena: "Incorrecta"
    });
    assert.equal(estado, 401);
});

test("Usuario inexistente", async () => {
    const estado = await enviar("/login", {
        usuario: "no_existe",
        contrasena: "Clave123"
    });
    assert.equal(estado, 401);
});

test("Ruta inexistente", async () => {
    const estado = await enviar("/otra-ruta", {
        usuario: "prueba_sena",
        contrasena: "Clave123"
    });
    assert.equal(estado, 404);
});
