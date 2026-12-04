# 2625. Flatten Deeply Nested Array

- **Número oficial en LeetCode:** 2625
- **Número dentro del reto:** Semana 2, problema 05
- **URL:** https://leetcode.com/problems/flatten-deeply-nested-array/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que devolver una versión aplanada de un arreglo anidado, pero solo hasta cierta profundidad `n`. Los elementos del arreglo original tienen profundidad 0. Un subarreglo se aplana solo si su profundidad actual es menor que `n`. Además, no se puede usar `Array.flat`.

- **Entradas:** `arr`, un arreglo que puede contener números u otros arreglos, y `n`, la profundidad máxima a aplanar.
- **Salida:** un nuevo arreglo con los elementos aplanados hasta esa profundidad.
- **Restricciones principales:** `0 <= n <= 1000`, y los números están entre -1000 y 1000.

## Estrategia de solución

Uso una función auxiliar recursiva `helper(items, depth)` que recorre los elementos de un arreglo:

- Si el elemento es un arreglo y `depth < n`, lo recorro con `helper(item, depth + 1)`, es decir, lo aplano.
- Si no es un arreglo, o su profundidad ya alcanzó `n`, lo agrego tal cual al resultado con `push`.

Empiezo con `helper(arr, 0)`, porque los elementos del arreglo original tienen profundidad 0. El resultado se va llenando en la variable `result` y se devuelve al final.

Elegí recursión porque la profundidad de anidamiento puede ser variable, y la función se llama a sí misma con un nivel más por cada arreglo que se aplana.

## Complejidad temporal

O(m), donde m es la cantidad total de elementos que se recorren, contando los que están dentro de los subarreglos aplanados. Cada elemento se visita una vez.

## Complejidad espacial

O(m) para el arreglo resultado. Además, la recursión usa espacio en la pila proporcional a la profundidad máxima de anidamiento, que está limitada por `n`.

## Casos relevantes

- **Caso normal:** con `n = 1` y `[1, [2, [3]]]`, el subarreglo `[2, [3]]` se aplana, pero `[3]` queda como elemento porque su profundidad es 1. El resultado es `[1, 2, [3]]`.
- **Caso límite:** con `n = 0`, no se aplana nada y el resultado es el arreglo original copiado.

## Reflexión breve

La principal dificultad fue entender que la profundidad se cuenta desde el arreglo original, no desde el subarreglo, y que el límite `n` decide cuándo dejar de aplanar. Aprendí a usar un parámetro de profundidad en la recursión para controlar hasta dónde llegar.

## Evidencia y trazabilidad

- **Resultado Accepted:** 84 / 84 casos de prueba aprobados. Runtime (anótalo de la captura).
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, HORA_ACCEPTED (hora de Guatemala, UTC-6).
- **Enlace del envío:** pendiente (agrégalo desde la pestaña Submissions).
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).# 2625. Flatten Deeply Nested Array

- **Número oficial en LeetCode:** 2625
- **Número dentro del reto:** Semana 2, problema 05
- **URL:** https://leetcode.com/problems/flatten-deeply-nested-array/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que devolver una versión aplanada de un arreglo anidado, pero solo hasta cierta profundidad `n`. Los elementos del arreglo original tienen profundidad 0. Un subarreglo se aplana solo si su profundidad actual es menor que `n`. Además, no se puede usar `Array.flat`.

- **Entradas:** `arr`, un arreglo que puede contener números u otros arreglos, y `n`, la profundidad máxima a aplanar.
- **Salida:** un nuevo arreglo con los elementos aplanados hasta esa profundidad.
- **Restricciones principales:** `0 <= n <= 1000`, y los números están entre -1000 y 1000.

## Estrategia de solución

Uso una función auxiliar recursiva `helper(items, depth)` que recorre los elementos de un arreglo:

- Si el elemento es un arreglo y `depth < n`, lo recorro con `helper(item, depth + 1)`, es decir, lo aplano.
- Si no es un arreglo, o su profundidad ya alcanzó `n`, lo agrego tal cual al resultado con `push`.

Empiezo con `helper(arr, 0)`, porque los elementos del arreglo original tienen profundidad 0. El resultado se va llenando en la variable `result` y se devuelve al final.

Elegí recursión porque la profundidad de anidamiento puede ser variable, y la función se llama a sí misma con un nivel más por cada arreglo que se aplana.

## Complejidad temporal

O(m), donde m es la cantidad total de elementos que se recorren, contando los que están dentro de los subarreglos aplanados. Cada elemento se visita una vez.

## Complejidad espacial

O(m) para el arreglo resultado. Además, la recursión usa espacio en la pila proporcional a la profundidad máxima de anidamiento, que está limitada por `n`.

## Casos relevantes

- **Caso normal:** con `n = 1` y `[1, [2, [3]]]`, el subarreglo `[2, [3]]` se aplana, pero `[3]` queda como elemento porque su profundidad es 1. El resultado es `[1, 2, [3]]`.
- **Caso límite:** con `n = 0`, no se aplana nada y el resultado es el arreglo original copiado.

## Reflexión breve

La principal dificultad fue entender que la profundidad se cuenta desde el arreglo original, no desde el subarreglo, y que el límite `n` decide cuándo dejar de aplanar. Aprendí a usar un parámetro de profundidad en la recursión para controlar hasta dónde llegar.

## Evidencia y trazabilidad

- **Resultado Accepted:** 84 / 84 casos de prueba aprobados. Runtime (anótalo de la captura).
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, HORA_ACCEPTED (hora de Guatemala, UTC-6).
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Enlace del envío:** https://leetcode.com/problems/flatten-deeply-nested-array/submissions/NÚMERO/
- **Commit de la solución:** `b6cba0c33fc5a8502603393d1831d106d539c642` (https://github.com/Chirimingo/algorithm-challenge/commit/b6cba0c33fc5a8502603393d1831d106d539c642)
- **Fecha y hora del commit:** 3 de diciembre de 2026, 23:03:06 (hora de Guatemala, UTC-6).