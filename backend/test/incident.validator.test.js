const {test} = require("node:test");
const assert = require("node:assert/strict");
const {validateIncidentInput} = require("../src/validators/incident.validator");
const example = {
    titulo: " Incidencia ficticia ", descripcion: " Prueba sintética ",
    fecha_incidente: "2027-01-01T10:00:00+01:00", id_organizacion: 1,
    id_tipo_incidente: "2"
};
test("normaliza texto, identificadores y ubicación opcional", () => {
    const result = validateIncidentInput(example);
    assert.equal(result.valid, true);
    assert.deepEqual(result.data, {...example, titulo: "Incidencia ficticia", descripcion: "Prueba sintética", id_organizacion: "1", id_ubicacion: null});
    assert.equal(validateIncidentInput({...example, id_ubicacion: "3"}).valid, true);
});
test("rechaza campos obligatorios ausentes y textos vacíos", () => {
    for (const entry of [{}, null, [], {...example, titulo: " "}, {...example, descripcion: " "}, {...example, id_organizacion: null}]) {
        assert.equal(validateIncidentInput(entry).valid, false);
    }
});
test("rechaza estado impuesto y campos internos", () => {
    for (const field of ["id_estado_incidente", "estado", "id_incidente", "activo", "fecha_creacion", "fecha_modificacion"]) {
        assert.equal(validateIncidentInput({...example, [field]: 1}).valid, false);
    }
});
test("rechaza identificadores inválidos, desbordados o imprecisos", () => {
    for (const id of [0, -1, 1.1, true, "01", " 1", "9223372036854775808", Number.MAX_SAFE_INTEGER+1, {}]) {
        assert.equal(validateIncidentInput({...example, id_tipo_incidente: id}).valid, false);
    }
    assert.equal(validateIncidentInput({...example, id_tipo_incidente: "9223372036854775807"}).valid, true);
});
test("valida calendario, hora y zona ISO explícita", () => {
    for (const date of ["2027-02-29T10:00:00Z", "2027-01-01T24:01:00Z", "2027-01-01T10:00:00", "2027-01-01T10:00:00+15:01", "2027-01-01T10:00:00+14:30", "0000-01-01T00:00:00Z", "2027-04-31T10:00:00Z"]) {
        assert.equal(validateIncidentInput({...example, fecha_incidente: date}).valid, false);
    }
    assert.equal(validateIncidentInput({...example, fecha_incidente: "2028-02-29T10:00:00.123Z"}).valid, true);
});
test("rechaza títulos demasiado largos y caracteres nulos", () => {
    assert.equal(validateIncidentInput({...example, titulo: "x".repeat(201)}).valid, false);
    assert.equal(validateIncidentInput({...example, descripcion: "x\0y"}).valid, false);
});
