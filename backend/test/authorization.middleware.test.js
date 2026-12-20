const test = require("node:test");
const assert = require("node:assert/strict");
const { requirePermission } = require("../src/middleware/authorization.middleware");

function createResponse() {
    return {
        statusCode: null,
        body: null,
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(payload) {
            this.body = payload;
            return this;
        }
    };
}

function invoke(middleware, req) {
    const res = createResponse();
    let nextCalled = false;

    middleware(req, res, () => {
        nextCalled = true;
    });

    return { res, nextCalled };
}

test("ADMINISTRADOR puede ejecutar operaciones exclusivas de organización", () => {
    const result = invoke(
        requirePermission("organization:write"),
        { auth: { id: "1", roles: ["ADMINISTRADOR"] } }
    );

    assert.equal(result.nextCalled, true);
    assert.equal(result.res.statusCode, null);
});

test("AGENTE recibe 403 en operaciones exclusivas de organización", () => {
    const result = invoke(
        requirePermission("organization:write"),
        { auth: { id: "2", roles: ["AGENTE"] } }
    );

    assert.equal(result.nextCalled, false);
    assert.equal(result.res.statusCode, 403);
    assert.deepEqual(result.res.body, {
        status: "error",
        message: "Acceso denegado"
    });
});

test("ADMINISTRADOR y AGENTE pueden consultar personas", () => {
    for (const role of ["ADMINISTRADOR", "AGENTE"]) {
        const result = invoke(
            requirePermission("persona:read"),
            { auth: { id: "1", roles: [role] } }
        );

        assert.equal(result.nextCalled, true);
        assert.equal(result.res.statusCode, null);
    }
});

test("una petición sin identidad recibe 401 antes de comprobar permisos", () => {
    const result = invoke(
        requirePermission("reports:read"),
        {}
    );

    assert.equal(result.nextCalled, false);
    assert.equal(result.res.statusCode, 401);
    assert.deepEqual(result.res.body, {
        status: "error",
        message: "Autenticación requerida"
    });
});

test("un permiso no definido falla al construir el middleware", () => {
    assert.throws(
        () => requirePermission("users:admin"),
        /Permiso no definido/
    );
});
