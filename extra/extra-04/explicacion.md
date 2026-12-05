# 2649. Nested Array Generator

- **Número oficial en LeetCode:** 2649
- **Número dentro del reto:** Práctica extra, extra-04 (posterior al cierre de la semana 2)
- **URL:** https://leetcode.com/problems/nested-array-generator/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que crear un generador que recorra un arreglo con anidamiento y produzca los enteros en orden in-order: de izquierda a derecha, y cuando encuentra un subarreglo, lo recorre completo antes de seguir.

- **Entradas:** un arreglo que puede contener enteros u otros arreglos.
- **Salida:** un generador que entrega los enteros uno por uno, en orden, y termina cuando no quedan más.
- **Restricciones principales:** el total de enteros, aplanado, puede llegar a 10^5, y el anidamiento puede ser muy profundo.

## Estrategia de solución

Uso un generador recursivo con `function*`. Recorro el arreglo con `for...of`:

- Si el elemento es un arreglo, lo recorro con `yield* inorderTraversal(item)`, que delega en un generador nuevo.
- Si es un entero, lo entrego con `yield item`.

Así no creo una versión aplanada del arreglo: los valores se producen mientras se recorre la estructura original.

Elegí `yield*` porque delega en el generador del subarreglo sin tener que manejar manualmente el estado de cada nivel.

## Complejidad temporal

O(n), donde n es la cantidad total de enteros. Cada elemento se visita una vez.

## Complejidad espacial

O(d) para la pila de llamadas, donde d es la profundidad máxima de anidamiento. No se crea ningún arreglo auxiliar.

## Casos relevantes

- **Caso normal:** con `[[[6]], [1, 3], []]`, el generador produce `6`, `1`, `3` y luego termina.
- **Caso límite:** con un arreglo vacío `[]`, el generador no produce ningún valor.

## Reflexión breve

Lo que más me costó fue entender la diferencia entre `yield` y `yield*`: el primero entrega un valor, y el segundo delega en otro generador. Aprendí que la recursión con generadores permite recorrer estructuras anidadas sin aplanarlas primero.

## Evidencia y trazabilidad

- **Resultado Accepted:** 34 / 34 casos de prueba aprobados. Runtime 166 ms, memoria 99.66 MB.
- **Fecha y hora del Accepted:** 4 de diciembre de 2026, 19:03 (hora de Guatemala, UTC-6). Fecha real, posterior al cierre de la semana 2.
- **Enlace del envío:** https://leetcode.com/problems/nested-array-generator/submissions/2209652422/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).