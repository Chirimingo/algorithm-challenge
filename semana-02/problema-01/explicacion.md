# 2622. Cache With Time Limit

- **Número oficial en LeetCode:** 2622
- **Número dentro del reto:** Semana 2, problema 01
- **URL:** https://leetcode.com/problems/cache-with-time-limit/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que crear una clase con tres métodos: `set`, `get` y `count`. Cada clave tiene una duración: pasado ese tiempo, la clave deja de estar disponible. `set` devuelve `true` si la clave ya existía y no había expirado, y `false` si no. Si la clave existe, se sobrescriben valor y duración. `get` devuelve el valor de una clave no expirada o `-1`. `count` devuelve cuántas claves siguen activas.

- **Entradas:** clave, valor y duración en milisegundos.
- **Salida:** booleano en `set`, valor o `-1` en `get`, número en `count`.
- **Restricciones principales:** duración entre 0 y 1000 ms, hasta 100 acciones.

## Estrategia de solución

Uso un `Map` que guarda por cada clave un objeto con el valor y la hora de expiración (`Date.now() + duration`). Así no hace falta un temporizador: cada vez que se consulta, se compara la hora de expiración con la hora actual.

- En `set`, reviso si la clave existe y `expiresAt > now`, guardo el nuevo valor y expiración, y devuelvo si ya existía.
- En `get`, si la clave no existe o ya expiró, devuelvo `-1`.
- En `count`, recorro los valores del `Map` y cuento los que no han expirado.

Elegí `Map` porque permite buscar y sobrescribir claves en tiempo constante.

## Complejidad temporal

- `set`: O(1), una búsqueda y una escritura en el `Map`.
- `get`: O(1), una búsqueda.
- `count`: O(n), donde n es el número de claves guardadas, porque hay que revisar cada una en cada llamada.

## Complejidad espacial

O(n), donde n es el número de claves guardadas. Cada clave ocupa un objeto con su valor y expiración.

## Casos relevantes

- **Caso normal:** `set(1, 42, 100)`, luego `get(1)` antes de los 100 ms devuelve `42`.
- **Caso límite:** `set` sobre una clave ya expirada devuelve `false`, porque el valor anterior ya no cuenta como activo. Después de expirar, `get` devuelve `-1`.

## Reflexión breve

La principal dificultad fue entender cuándo una clave está "activa", sobre todo al sobrescribirla: `set` debe devolver `true` solo si la clave seguía vigente. También aprendí que no hace falta borrar las claves expiradas al momento; basta con comparar la hora de expiración cuando se consulta.

## Evidencia y trazabilidad

- **Resultado Accepted:** 10 / 10 casos de prueba aprobados. Runtime 54 ms, memoria 56.10 MB.
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, 14:13 (hora de Guatemala, UTC-6).
- **Enlace del envío:** https://leetcode.com/problems/cache-with-time-limit/submissions/2208905298/
- **Capturas:** `evidencias/accepted.png` (resultado) y `evidencias/usuario-o-envio.png` (usuario MarcoSamayoa).
- **Commit de la solución:** `df0d8efb56a9429ade2a93c0e8ba486d356fab07`
  - Enlace: https://github.com/Chirimingo/algorithm-challenge/commit/df0d8efb56a9429ade2a93c0e8ba486d356fab07
  - Fecha y hora del commit: 3 de diciembre de 2026, 13:55:41 (hora de Guatemala, UTC-6).
- **Nota sobre el orden:** el commit se registró antes del envío Accepted mostrado en la captura. El código de `solucion.js` es el mismo que se aceptó en LeetCode.