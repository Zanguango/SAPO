const test = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");

// Las rutas utilizadas terminan en la validación previa a la persistencia.
Object.assign(process.env, {
    DB_HOST: "127.0.0.1",
    DB_PORT: "1",
    DB_NAME: "sapo_inexistente_prueba",
    DB_USER: "sin_acceso",
    DB_PASSWORD: "",
    AUTH_TOKEN_SECRET: ""
});

const app = require("../src/app");
const pool = require("../src/config/database");
const server = app.listen(0, "127.0.0.1");
const ready = once(server, "listening");

async function post(route, rawJson) {
    await ready;
    return fetch(`http://127.0.0.1:${server.address().port}${route}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: rawJson
    });
}

test("un JSON que supera 10 KB recibe 413 sin consultar PostgreSQL", async () => {
    const response = await post("/ruta-inexistente", JSON.stringify({ texto: "x".repeat(11000) }));
    assert.equal(response.status, 413);
    assert.deepEqual(await response.json(), {
        status: "error",
        message: "El cuerpo JSON supera el límite de 10 KB"
    });
});

test("un JSON mal formado mantiene la respuesta 400", async () => {
    const response = await post("/ruta-inexistente", "{");
    assert.equal(response.status, 400);
});

test("un identificador de login con carácter nulo se rechaza antes de consultar la base", async () => {
    const response = await post("/api/auth/login", JSON.stringify({ identifier: "demo\0", password: "ficticia" }));
    assert.equal(response.status, 400);
});

test.after(async () => {
    await ready;
    await new Promise(resolve => server.close(resolve));
    await pool.end();
});
