process.env.AUTH_TOKEN_SECRET ??= require("node:crypto")
    .randomBytes(48)
    .toString("base64url");

const test = require("node:test");
const assert = require("node:assert/strict");
const {
    signAccessToken,
    verifyAccessToken
} = require("../src/services/token.service");

test("signAccessToken crea un token firmado con identidad y versión", () => {
    const token = signAccessToken({
        id_usuario: "42",
        auth_version: 3
    });

    const payload = verifyAccessToken(token);

    assert.equal(payload.sub, "42");
    assert.equal(payload.ver, 3);
    assert.ok(payload.exp > payload.iat);
});

test("verifyAccessToken rechaza firmas alteradas y tokens caducados", () => {
    const token = signAccessToken({
        id_usuario: "42",
        auth_version: 1
    });

    const [header, payload, signature] = token.split(".");
    const alteredPayload = Buffer.from(
        JSON.stringify({ sub: "99" }),
        "utf8"
    ).toString("base64url");

    assert.throws(
        () => verifyAccessToken(`${header}.${alteredPayload}.${signature}`)
    );

    const expiredToken = signAccessToken(
        { id_usuario: "42", auth_version: 1 },
        { nowSeconds: 1, ttlSeconds: 1 }
    );

    assert.throws(() => verifyAccessToken(expiredToken));
});

test("verifyAccessToken rechaza un formato que no sea JWT de tres partes", () => {
    assert.throws(() => verifyAccessToken("no.es.valido.extra"));
});
