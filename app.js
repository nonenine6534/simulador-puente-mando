// Simulador de puente de mando: rumbo, velocidad, timón y alarmas.
// Datos ficticios; consola educativa sin dependencias.
"use strict";

function normalizarRumbo(grados) {
  return ((grados % 360) + 360) % 360;
}

class Puente {
  constructor(rumbo = 0, velocidad = 0, velocidadMaxima = 20) {
    this.rumbo = normalizarRumbo(rumbo); // grados, 0 = norte
    this.velocidad = velocidad;          // nudos
    this.velocidadMaxima = velocidadMaxima;
    this.timon = 0;                      // grados de pala, -35..35
  }

  ponerTimon(grados) {
    if (grados < -35 || grados > 35) {
      throw new Error("el timón va de -35 a 35 grados");
    }
    this.timon = grados;
    return this.timon;
  }

  // Avanza `minutos`: el rumbo gira según timón y velocidad (sin velocidad
  // apenas hay gobierno, como en un buque real).
  avanzar(minutos) {
    if (minutos <= 0) throw new Error("minutos debe ser positivo");
    const giroPorMinuto = this.timon * 0.1 * Math.min(this.velocidad / 10, 1);
    this.rumbo = normalizarRumbo(this.rumbo + giroPorMinuto * minutos);
    return this.estado();
  }

  acelerar(nudos) {
    this.velocidad = Math.max(0, this.velocidad + nudos);
    return this.velocidad;
  }

  alarmas() {
    const lista = [];
    if (this.velocidad > this.velocidadMaxima) {
      lista.push(`velocidad ${this.velocidad} nudos sobre el máximo ${this.velocidadMaxima}`);
    }
    if (Math.abs(this.timon) >= 30 && this.velocidad >= 15) {
      lista.push("timón a la banda a alta velocidad");
    }
    if (this.velocidad === 0 && this.timon !== 0) {
      lista.push("timón metido sin velocidad: sin gobierno");
    }
    return lista;
  }

  estado() {
    return {
      rumbo: Math.round(this.rumbo * 10) / 10,
      velocidad: this.velocidad,
      timon: this.timon,
      alarmas: this.alarmas(),
    };
  }
}

function demo() {
  const puente = new Puente(350, 10);
  puente.ponerTimon(10);
  console.log("Tras 5 min con timón 10 a estribor:", puente.avanzar(5));
  puente.ponerTimon(0);
  puente.acelerar(12);
  console.log("Acelerando de más:", puente.estado());
  return puente;
}

if (require.main === module) demo();
module.exports = { Puente, normalizarRumbo };
