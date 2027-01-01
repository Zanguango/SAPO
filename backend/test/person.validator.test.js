const test = require("node:test");
const assert = require("node:assert/strict");
const { validatePersonInput } = require("../src/validators/person.validator");

test("acepta los campos obligatorios y normaliza espacios exteriores", () => {
    const result = validatePersonInput({
        dni: "  DEMO-001 ",
        nombre: "  Ana ",
        apellidos: " Pérez García "
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.data, {
        dni: "DEMO-001",
        nombre: "Ana",
        apellidos: "Pérez García",
        fecha_nacimiento: null,
        telefono: null,
        email: null,
        domicilio: null,
        observaciones: null
    });
});

test("rechaza datos obligatorios ausentes", () => {
    const result = validatePersonInput({});

    assert.equal(result.valid, false);
    assert.equal(result.errors.length, 3);
});

test("rechaza campos no permitidos para evitar asignación masiva", () => {
    const result = validatePersonInput({
        dni: "DEMO-002",
        nombre: "Luis",
        apellidos: "Ruiz",
        activo: false,
        id_persona: "99"
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.some(error => error.includes("activo")));
    assert.ok(result.errors.some(error => error.includes("id_persona")));
});

test("rechaza fechas inexistentes y formatos de fecha no admitidos", () => {
    for (const fecha of ["2026-02-30", "20/12/2026", "2026-2-2"]) {
        const result = validatePersonInput({
            dni: "DEMO-003",
            nombre: "Eva",
            apellidos: "Díaz",
            fecha_nacimiento: fecha
        });

        assert.equal(result.valid, false);
    }
});

test("rechaza email inválido y longitudes superiores al esquema", () => {
    const result = validatePersonInput({
        dni: "D".repeat(21),
        nombre: "N".repeat(101),
        apellidos: "A".repeat(151),
        email: "correo-no-valido",
        telefono: "T".repeat(31)
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.some(error => error.includes("dni")));
    assert.ok(result.errors.some(error => error.includes("nombre")));
    assert.ok(result.errors.some(error => error.includes("apellidos")));
    assert.ok(result.errors.some(error => error.includes("telefono")));
    assert.ok(result.errors.some(error => error.includes("email")));
});


test("rechaza caracteres nulos en los campos de texto", () => {
    const base = { dni: "DEMO-NUL", nombre: "Persona", apellidos: "Ficticia" };
    for (const field of ["dni", "nombre", "apellidos", "telefono", "email", "domicilio", "observaciones"]) {
        const result = validatePersonInput({ ...base, [field]: "DEMO\0" });
        assert.equal(result.valid, false);
        assert.ok(result.errors.some(error => error.includes(field)));
    }
});
