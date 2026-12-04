# 2624. Snail Traversal

- **Número oficial en LeetCode:** 2624
- **Número dentro del reto:** Semana 2, problema 04
- **URL:** https://leetcode.com/problems/snail-traversal/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que añadir a `Array.prototype` un método `snail(rowsCount, colsCount)` que convierta el arreglo en una matriz de `rowsCount` filas y `colsCount` columnas, llenándola en orden "caracol": la primera columna de arriba hacia abajo, la siguiente de abajo hacia arriba, y así alternando.

- **Entradas:** `rowsCount` y `colsCount`, enteros positivos.
- **Salida:** una matriz (arreglo de arreglos). Si `rowsCount * colsCount` no es igual a la longitud del arreglo, se devuelve un arreglo vacío.
- **Restricciones principales:** longitud del arreglo hasta 250, y `rowsCount` y `colsCount` entre 1 y 250.

## Estrategia de solución

Primero valido que el tamaño pedido coincida con `this.length`. Si no coincide, devuelvo `[]`.

Después creo la matriz vacía con `rowsCount` filas y voy recorriendo las columnas en orden:

- Si la columna es par (0, 2, 4...), la recorro de arriba hacia abajo.
- Si la columna es impar (1, 3, 5...), la recorro de abajo hacia arriba.

En cada paso tomo el siguiente valor de `this` con un índice que avanza una posición. Así los valores quedan en el orden exacto del enunciado.

Elegí recorrer por columnas porque el patrón caracol se describe por columnas, y así cada columna se llena completa antes de pasar a la siguiente.

## Complejidad temporal

O(n), donde n es `rowsCount * colsCount`. Cada posición de la matriz se escribe exactamente una vez.

## Complejidad espacial

O(n) para la matriz resultado. No uso estructuras auxiliares adicionales, salvo el índice.

## Casos relevantes

- **Caso normal:** con `[1, 2, 3, 4]`, `rowsCount = 1` y `colsCount = 4`, el resultado es `[[1, 2, 3, 4]]`. Cada columna tiene una sola fila, así que el orden se mantiene.
- **Caso límite:** con `[1, 3]`, `rowsCount = 2` y `colsCount = 2`, la longitud (2) no coincide con 4, así que el resultado es `[]`.

## Reflexión breve

La principal dificultad fue entender que el sentido alterna por columna, no por fila, y no confundir qué índice de `this` debía avanzar. Aprendí que muchos problemas de recorrido se resuelven con un índice que avanza y reglas simples sobre el orden de las posiciones.

## Evidencia y trazabilidad

- **Resultado Accepted:** 84 / 84 casos de prueba aprobados. Runtime 132 ms, memoria 73.68 MB.
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, 22:30 (hora de Guatemala, UTC-6).
- **Enlace del envío:** https://leetcode.com/problems/snail-traversal/submissions/2209047348/
- **Capturas:** `evidencias/accepted.png` (resultado, usuario MarcoSamayoa y código del envío).
- **Commit de la solución:** `f6ecb099124429f4ca374772a1f62bd7d7ccca10` (https://github.com/Chirimingo/algorithm-challenge/commit/f6ecb099124429f4ca374772a1f62bd7d7ccca10)
- **Fecha y hora del commit:** 3 de diciembre de 2026, 22:38:49 (hora de Guatemala, UTC-6).