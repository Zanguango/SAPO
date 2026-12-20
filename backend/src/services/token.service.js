const {
    createHmac,
    randomUUID,
    timingSafeEqual
} = require("node:crypto");
const config = require("../config/env");

const TOKEN_HEADER = Object.freeze({
    alg: "HS256",
    typ: "JWT"
});
const TOKEN_ISSUER = "sapo-api";
const TOKEN_AUDIENCE = "sapo-client";
const CLOCK_TOLERANCE_SECONDS = 30;

function getSecret() {
    const secret = config.auth.tokenSecret;

    if (typeof secret !== "string" || Buffer.byteLength(secret, "utf8") < 32) {
        throw new Error(
            "AUTH_TOKEN_SECRET debe configurarse con al menos 32 bytes aleatorios en el archivo .env local."
        );
    }

    return secret;
}

function encodeJson(value) {
    return Buffer.from(JSON.stringify(value), "utf8").toString("base64url");
}

function signContent(content) {
    return createHmac("sha256", getSecret())
        .update(content)
        .digest("base64url");
}

function signAccessToken(user, options = {}) {
    if (!user || !/^[1-9]\d*$/.test(String(user.id_usuario))) {
        throw new TypeError("Identificador de usuario no válido.");
    }

    const authVersion = Number(user.auth_version);

    if (!Number.isInteger(authVersion) || authVersion < 1) {
        throw new TypeError("Versión de autenticación no válida.");
    }

    const nowSeconds = options.nowSeconds ?? Math.floor(Date.now() / 1000);
    const ttlSeconds = options.ttlSeconds ?? config.auth.tokenTtlSeconds;

    if (!Number.isInteger(ttlSeconds) || ttlSeconds < 1 || ttlSeconds > 3600) {
        throw new TypeError("La duración del token debe estar entre 1 y 3600 segundos.");
    }

    const header = encodeJson(TOKEN_HEADER);
    const payload = encodeJson({
        iss: TOKEN_ISSUER,
        aud: TOKEN_AUDIENCE,
        sub: String(user.id_usuario),
        ver: authVersion,
        iat: nowSeconds,
        exp: nowSeconds + ttlSeconds,
        jti: randomUUID()
    });

    const content = `${header}.${payload}`;
    return `${content}.${signContent(content)}`;
}

function decodeBase64Url(value) {
    if (!/^[A-Za-z0-9_-]+$/.test(value)) {
        throw new Error("Token no válido.");
    }

    const decoded = Buffer.from(value, "base64url");

    if (decoded.toString("base64url") !== value) {
        throw new Error("Token no válido.");
    }

    return decoded;
}

function verifyAccessToken(token, options = {}) {
    if (typeof token !== "string" || token.length > 4096) {
        throw new Error("Token no válido.");
    }

    const parts = token.split(".");

    if (parts.length !== 3) {
        throw new Error("Token no válido.");
    }

    const [headerPart, payloadPart, signaturePart] = parts;
    const content = `${headerPart}.${payloadPart}`;
    const expectedSignature = Buffer.from(signContent(content), "base64url");
    const actualSignature = decodeBase64Url(signaturePart);

    if (
        actualSignature.length !== expectedSignature.length
        || !timingSafeEqual(actualSignature, expectedSignature)
    ) {
        throw new Error("Token no válido.");
    }

    let header;
    let payload;

    try {
        header = JSON.parse(decodeBase64Url(headerPart).toString("utf8"));
        payload = JSON.parse(decodeBase64Url(payloadPart).toString("utf8"));
    } catch {
        throw new Error("Token no válido.");
    }

    if (
        header.alg !== TOKEN_HEADER.alg
        || header.typ !== TOKEN_HEADER.typ
        || payload.iss !== TOKEN_ISSUER
        || payload.aud !== TOKEN_AUDIENCE
        || typeof payload.sub !== "string"
        || !/^[1-9]\d*$/.test(payload.sub)
        || !Number.isInteger(payload.ver)
        || payload.ver < 1
        || !Number.isInteger(payload.iat)
        || !Number.isInteger(payload.exp)
        || typeof payload.jti !== "string"
        || payload.jti.length < 16
    ) {
        throw new Error("Token no válido.");
    }

    const nowSeconds = options.nowSeconds ?? Math.floor(Date.now() / 1000);

    if (
        payload.iat > nowSeconds + CLOCK_TOLERANCE_SECONDS
        || payload.exp <= nowSeconds
        || payload.exp <= payload.iat
        || payload.exp - payload.iat > 3600
    ) {
        throw new Error("Token caducado o fuera de su periodo de validez.");
    }

    return payload;
}

module.exports = {
    signAccessToken,
    verifyAccessToken
};
