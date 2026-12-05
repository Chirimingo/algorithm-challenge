# 2637. Promise Time Limit

- **Número oficial en LeetCode:** 2637
- **Número dentro del reto:** Práctica extra, extra-03 (posterior al cierre de la semana 2)
- **URL:** https://leetcode.com/problems/promise-time-limit/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que devolver una nueva función asíncrona que ejecute `fn` con los mismos argumentos, pero con un límite de `t` milisegundos. Si `fn` termina a tiempo, la nueva función se resuelve con su resultado. Si no, se rechaza con el texto `"Time Limit Exceeded"`.

- **Entradas:** una función asíncrona `fn`, un tiempo `t` en milisegundos y los argumentos de cada llamada.
- **Salida:** una función asíncrona que devuelve una promesa resuelta o rechazada.
- **Restricciones principales:** `0 <= t <= 1000`, hasta 10 argumentos, y `fn` siempre devuelve una promesa.

## Estrategia de solución

Creo una promesa que compite entre dos eventos: el resultado de `fn` y un temporizador de `t` ms.

- Inicio un `setTimeout` que rechaza con `"Time Limit Exceeded"` cuando se cumple el tiempo.
- Llamo a `fn(...args)` y, si se resuelve, cancelo el temporizador con `clearTimeout` y resuelvo con el resultado.
- Si `fn` falla, cancelo el temporizador y rechazo con el error original.

Así, la promesa se decide por el evento que ocurra primero.

## Complejidad temporal

O(1) de trabajo propio por llamada. El tiempo total depende de `fn` y de `t`, no del tamaño de la entrada.

## Complejidad espacial

O(1). Solo se guardan el temporizador y la promesa de cada llamada.

## Casos relevantes

- **Caso normal:** `fn` tarda 100 ms y `t = 150`; la promesa se resuelve con el resultado porque termina antes del límite.
- **Caso límite:** `fn` tarda 100 ms y `t = 50`; la promesa se rechaza con `"Time Limit Exceeded"` a los 50 ms.

## Reflexión breve

Lo que más me costó fue entender que el `setTimeout` y `fn` corren al mismo tiempo, y que lo que decide el resultado es cuál termina primero. Aprendí que `clearTimeout` es importante para no dejar temporizadores activos después de que la promesa ya se resolvió.

## Evidencia y trazabilidad

- **Resultado Accepted:** 16 / 16 casos de prueba aprobados. Runtime 50 ms, memoria 56.51 MB.
- **Fecha y hora del Accepted:** 4 de diciembre de 2026, 18:59 (hora de Guatemala, UTC-6). Fecha real, posterior al cierre de la semana 2.
- **Enlace del envío:** https://leetcode.com/problems/promise-time-limit/submissions/2209651715/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).