# Simulador de puente de mando

Consola de rumbo, velocidad, timón y alarmas de navegación. Proyecto educativo de práctica de Carlos Destrades (nonenine6534), con datos ficticios.

## Problema que resuelve

Gobernar un buque no es sumar grados sin más: el rumbo cruza el 360°/0°, y **sin velocidad apenas hay gobierno** aunque metas timón. Este simulador modela eso (el giro depende del timón y de la velocidad) y levanta alarmas cuando la maniobra es insegura: sobrevelocidad, timón a la banda a alta velocidad o timón metido sin velocidad.

## Cómo ejecutarlo

```bash
node app.js
node test.js
```

Sin dependencias (solo Node.js).

## Ejemplo

```text
Tras 5 min con timón 10 a estribor: { rumbo: 355, velocidad: 10, timon: 10, alarmas: [] }
Acelerando de más: { rumbo: 355, velocidad: 22, timon: 0,
  alarmas: [ 'velocidad 22 nudos sobre el máximo 20' ] }
```

## Mejora del 2026-12-30

- Clase `Puente` con rumbo normalizado [0, 360), timón validado (-35..35) y giro según timón y velocidad.
- Alarmas de navegación y velocidad nunca negativa.
- `test.js` con 4 grupos de pruebas: normalización y cruce por el norte, falta de gobierno sin velocidad, alarmas y validación.
