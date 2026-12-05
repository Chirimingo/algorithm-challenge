# 2627. Debounce

- **Número oficial en LeetCode:** 2627
- **Número dentro del reto:** Práctica extra, extra-01 (posterior al cierre de la semana 2)
- **URL:** https://leetcode.com/problems/debounce/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que devolver una versión "debounced" de una función. Al llamarla, su ejecución se retrasa `t` milisegundos. Si vuelve a llamarse antes de que pase ese tiempo, la llamada anterior se cancela y solo se ejecuta la última.

- **Entradas:** una función `fn` y un tiempo `t` en milisegundos.
- **Salida:** una función que recibe los mismos argumentos y ejecuta `fn` con los últimos argumentos, después de `t` ms sin nuevas llamadas.
- **Restricciones principales:** `0 <= t <= 1000`, hasta 10 llamadas.

## Estrategia de solución

Uso una variable `timer` que guarda el identificador del temporizador activo.

- Cada vez que se llama a la función devuelta, si ya hay un temporizador, lo cancelo con `clearTimeout`.
- Creo un nuevo `setTimeout` con `t` ms que ejecuta `fn` con los argumentos recibidos y limpia `timer`.

Así, si llegan llamadas seguidas dentro de la ventana de `t` ms, cada una cancela a la anterior, y solo la última se ejecuta.

## Complejidad temporal

O(1) por llamada: se cancela un temporizador y se crea otro.

## Complejidad espacial

O(1). Solo guardo un temporizador y los argumentos de la última llamada.

## Casos relevantes

- **Caso normal:** con `t = 50` y llamadas en 50 ms y 75 ms, la primera se cancela y la segunda se ejecuta en 125 ms.
- **Caso límite:** con `t = 20` y llamadas en 50 ms y 100 ms, ambas se ejecutan porque no se superponen dentro de la ventana.

## Reflexión breve

La parte más importante fue entender que el temporizador no se "reinicia" solo: hay que cancelar el anterior con `clearTimeout` y crear uno nuevo. Aprendí que esto sirve para evitar ejecuciones repetidas en eventos rápidos, como escribir en un buscador.

## Evidencia y trazabilidad

- **Resultado Accepted:** 9 / 9 casos de prueba aprobados. Runtime 52 ms, memoria 56.69 MB.
- **Fecha y hora del Accepted:** 4 de diciembre de 2026, 18:50 (hora de Guatemala, UTC-6). Fecha real, posterior al cierre de la semana 2.
- **Enlace del envío:** https://leetcode.com/problems/debounce/submissions/2209649897/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).