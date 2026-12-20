const {
    randomBytes,
    scrypt,
    timingSafeEqual
} = require("node:crypto");
const { promisify } = require("node:util");

const scryptAsync = promisify(scrypt);

const PARAMETERS = Object.freeze({
    N: 32768,
    r: 8,
    p: 1,
    keyLength: 64,
    maxmem: 64 * 1024 * 1024
});

function validatePassword(password) {
    return typeof password === "string"
        && password.length >= 12
        && Buffer.byteLength(password, "utf8") <= 1024;
}

async function hashPassword(password) {
    if (!validatePassword(password)) {
        throw new TypeError("La contraseña debe tener al menos 12 caracteres y no superar 1024 bytes.");
    }

    const salt = randomBytes(16);
    const derivedKey = await scryptAsync(
        password,
        salt,
        PARAMETERS.keyLength,
        {
            N: PARAMETERS.N,
            r: PARAMETERS.r,
            p: PARAMETERS.p,
            maxmem: PARAMETERS.maxmem
        }
    );

    return [
        "scrypt",
        PARAMETERS.N,
        PARAMETERS.r,
        PARAMETERS.p,
        salt.toString("base64url"),
        Buffer.from(derivedKey).toString("base64url")
    ].join("$");
}

async function verifyPassword(password, encodedHash) {
    if (
        typeof password !== "string"
        || Buffer.byteLength(password, "utf8") > 1024
        || typeof encodedHash !== "string"
    ) {
        return false;
    }

    const parts = encodedHash.split("$");

    if (parts.length !== 6 || parts[0] !== "scrypt") {
        return false;
    }

    const [algorithm, n, r, p, saltEncoded, hashEncoded] = parts;

    if (
        algorithm !== "scrypt"
        || Number(n) !== PARAMETERS.N
        || Number(r) !== PARAMETERS.r
        || Number(p) !== PARAMETERS.p
        || !/^[A-Za-z0-9_-]+$/.test(saltEncoded)
        || !/^[A-Za-z0-9_-]+$/.test(hashEncoded)
    ) {
        return false;
    }

    const salt = Buffer.from(saltEncoded, "base64url");
    const expected = Buffer.from(hashEncoded, "base64url");

    if (salt.length !== 16 || expected.length !== PARAMETERS.keyLength) {
        return false;
    }

    try {
        const actual = Buffer.from(await scryptAsync(
            password,
            salt,
            PARAMETERS.keyLength,
            {
                N: PARAMETERS.N,
                r: PARAMETERS.r,
                p: PARAMETERS.p,
                maxmem: PARAMETERS.maxmem
            }
        ));

        return timingSafeEqual(actual, expected);
    } catch {
        return false;
    }
}

module.exports = {
    hashPassword,
    verifyPassword,
    validatePassword
};
