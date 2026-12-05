# 2631. Group By

- **Número oficial en LeetCode:** 2631
- **Número dentro del reto:** Práctica extra, extra-02 (posterior al cierre de la semana 2)
- **URL:** https://leetcode.com/problems/group-by/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que añadir a los arreglos un método `groupBy(fn)` que devuelva un objeto. Cada clave es el resultado de `fn` aplicado a un elemento, y cada valor es un arreglo con todos los elementos que generaron esa clave, en su orden original.

- **Entradas:** una función `fn` que recibe un elemento y devuelve un texto (la clave).
- **Salida:** un objeto con las claves y sus listas de elementos.
- **Restricciones principales:** el arreglo puede tener hasta 10^5 elementos, y `fn` siempre devuelve un string.

## Estrategia de solución

Recorro el arreglo una vez con `for...of` sobre `this`.

- Para cada elemento, calculo su clave con `fn(item)`.
- Si la clave no existe en el resultado, creo un arreglo vacío para ella.
- Agrego el elemento al arreglo de esa clave con `push`.

Elegí un objeto simple como resultado porque las claves son strings, y `push` mantiene el orden de aparición en el arreglo original.

## Complejidad temporal

O(n), donde n es la cantidad de elementos. Cada elemento se procesa una vez, y calcular la clave y agregarlo son operaciones de tiempo constante.

## Complejidad espacial

O(n) para el objeto resultado, que guarda todos los elementos agrupados.

## Casos relevantes

- **Caso normal:** con `[{id:"1"}, {id:"1"}, {id:"2"}]` y `fn` que devuelve `item.id`, el resultado agrupa los dos de `"1"` y el de `"2"`.
- **Caso límite:** con un arreglo vacío, el resultado es `{}`.

## Reflexión breve

La parte que más me costó fue entender que `this` dentro de `Array.prototype` es el arreglo sobre el que se llama el método. Aprendí que agrupar datos es una operación común, y que una sola pasada con un objeto de claves basta para resolverla.

## Evidencia y trazabilidad

- **Resultado Accepted:** 86 / 86 casos de prueba aprobados. Runtime 95 ms, memoria 88.08 MB.
- **Fecha y hora del Accepted:** 4 de diciembre de 2026, 18:56 (hora de Guatemala, UTC-6). Fecha real, posterior al cierre de la semana 2.
- **Enlace del envío:** https://leetcode.com/problems/group-by/submissions/2209651064/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** pendiente (SHA y enlace al hacer el commit).
- **Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).