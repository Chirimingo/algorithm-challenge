# 2693. Call Function with Custom Context

- **Número oficial en LeetCode:** 2693
- **Número dentro del reto:** Práctica extra, extra-05 (posterior al cierre de la semana 2)
- **URL:** https://leetcode.com/problems/call-function-with-custom-context/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que añadir a todas las funciones un método `callPolyfill(context, ...args)` que ejecute la función con `this` igual al objeto `context` y con los argumentos restantes, sin usar `Function.call`.

- **Entradas:** un objeto `context` y una lista de argumentos adicionales.
- **Salida:** el valor que devuelve la función original con ese `this`.
- **Restricciones principales:** `context` es un objeto no nulo; hasta 100 argumentos.

## Estrategia de solución

Como no puedo usar `call`, fuerzo el `this` convirtiendo la función en un método del objeto.

- Creo una clave única con `Symbol()` para no pisar propiedades existentes.
- Guardo la función actual (`this`) en `context[key]`.
- La llamo como método, `context[key](...args)`, lo que hace que `this` sea `context`.
- Borro la propiedad temporal con `delete` y devuelvo el resultado.

Elegí `Symbol` porque garantiza que la clave temporal no choque con ninguna propiedad del objeto del usuario.

## Complejidad temporal

O(k), donde k es la cantidad de argumentos, porque hay que pasarlos todos a la función.

## Complejidad espacial

O(1) de memoria adicional: solo se usa una propiedad temporal, que se elimina al final.

## Casos relevantes

- **Caso normal:** `add` con `this.a = 5` y argumento `7` devuelve `12`.
- **Caso límite:** si el objeto ya tenía propiedades con nombres comunes, como `a` o `item`, no se afectan, porque la clave temporal es un `Symbol` distinto.

## Reflexión breve

Lo que más me costó fue entender cómo se puede fijar `this` sin `call`. La idea clave es que, cuando una función se invoca como método de un objeto, `this` apunta a ese objeto. Aprendí que los `Symbol` son útiles para agregar propiedades temporales sin riesgo de colisión.

## Evidencia y trazabilidad

- **Resultado Accepted:** 105 / 105 casos de prueba aprobados. Runtime 53 ms, memoria 56.52 MB.
- **Fecha y hora del Accepted:** 4 de diciembre de 2026, 19:05 (hora de Guatemala, UTC-6). Fecha real, posterior al cierre de la semana 2.
- **Enlace del envío:** https://leetcode.com/problems/call-function-with-custom-context/submissions/2209652915/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).