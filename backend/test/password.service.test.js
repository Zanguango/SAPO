const test = require("node:test");
const assert = require("node:assert/strict");
const {
    hashPassword,
    verifyPassword,
    validatePassword
} = require("../src/services/password.service");

test("hashPassword genera un hash scrypt no reversible y verificable", async () => {
    const password = "SAPO-Prueba-Segura-2026!";
    const hash = await hashPassword(password);

    assert.notEqual(hash, password);
    assert.match(hash, /^scrypt\$32768\$8\$1\$/);
    assert.equal(await verifyPassword(password, hash), true);
    assert.equal(await verifyPassword("Otra-Contraseña-2026!", hash), false);
});

test("validatePassword exige longitud mínima y límite de bytes", () => {
    assert.equal(validatePassword("corta"), false);
    assert.equal(validatePassword("SAPO-Prueba-Segura-2026!"), true);
    assert.equal(validatePassword("ñ".repeat(513)), false);
});

test("verifyPassword rechaza hashes alterados o con parámetros no admitidos", async () => {
    assert.equal(await verifyPassword("cualquier-password", "texto-plano"), false);
    assert.equal(await verifyPassword("cualquier-password", "scrypt$1$1$1$abc$def"), false);
});
