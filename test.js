"use strict";
const assert = require("assert");
const { Puente, normalizarRumbo } = require("./app.js");

// Rumbo normalizado y cruce por el norte (350 + giro pasa a valores bajos).
assert.strictEqual(normalizarRumbo(-10), 350);
assert.strictEqual(normalizarRumbo(370), 10);
const p = new Puente(350, 10);
p.ponerTimon(10);
assert.strictEqual(p.avanzar(5).rumbo, 355); // 10 * 0.1 * 1 * 5 = 5 grados
assert.strictEqual(p.avanzar(10).rumbo, 5);  // cruza el 360 sin romperse

// Sin velocidad apenas hay gobierno y salta la alarma correspondiente.
const parado = new Puente(90, 0);
parado.ponerTimon(20);
assert.strictEqual(parado.avanzar(5).rumbo, 90);
assert.ok(parado.alarmas().some((a) => a.includes("sin gobierno")));

// Alarmas de velocidad y validación del timón.
const rapido = new Puente(0, 10);
rapido.acelerar(12);
assert.strictEqual(rapido.velocidad, 22);
assert.ok(rapido.alarmas().some((a) => a.includes("sobre el máximo")));
assert.throws(() => rapido.ponerTimon(40), /-35 a 35/);
rapido.acelerar(-100);
assert.strictEqual(rapido.velocidad, 0); // nunca negativa

console.log("OK 4 grupos de pruebas");
