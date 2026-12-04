# 2623. Memoize

- **Número oficial en LeetCode:** 2623
- **Número dentro del reto:** Semana 2, problema 03
- **URL:** https://leetcode.com/problems/memoize/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que escribir una función `memoize(fn)` que devuelva otra función con la misma funcionalidad, pero que nunca llame dos veces a `fn` con los mismos argumentos. Si ya tiene el resultado guardado, lo devuelve directamente.

- **Entradas:** una función `fn` (puede ser `sum`, `fib` o `factorial`) y, en cada llamada, sus argumentos.
- **Salida:** una función memoizada que devuelve el mismo resultado que `fn`.
- **Restricciones principales:** `sum` recibe dos enteros y `(2, 3)` y `(3, 2)` deben tratarse como llamadas distintas; `fib` y `factorial` reciben un entero `n` entre 1 y 10; hay hasta 10^5 acciones.

## Estrategia de solución

Uso un `Map` como caché. Cada vez que se llama a la función memoizada, construyo una clave a partir de los argumentos y reviso si ya existe en el `Map`.

- Convierto los argumentos en texto con `JSON.stringify(args)`. Así `[2, 3]` y `[3, 2]` generan claves distintas, como pide el enunciado.
- Si la clave ya está en el `Map`, devuelvo el valor guardado sin llamar a `fn`.
- Si no está, llamo a `fn` con `...args`, guardo el resultado en el `Map` y lo devuelvo.

Elegí `Map` porque permite buscar y guardar claves en tiempo constante, y acepta cualquier clave como texto.

## Complejidad temporal

- Caso con acierto en caché: O(k), donde k es la longitud de la clave, por el `JSON.stringify`.
- Caso sin acierto: O(k) más el costo de `fn`, que en este problema es lo que domina.

## Complejidad espacial

O(n · k), donde n es el número de combinaciones de argumentos guardadas y k el tamaño de cada clave. Cada resultado ocupa una entrada en el `Map`.

## Casos relevantes

- **Caso normal:** `memoizedSum(2, 2)` se llama dos veces; la segunda vez devuelve `4` desde la caché y `sum` solo se ejecuta una vez.
- **Caso límite:** `memoizedSum(2, 3)` y `memoizedSum(3, 2)` son llamadas distintas, así que `sum` se ejecuta dos veces, porque el orden de los argumentos cambia la clave.

## Reflexión breve

La principal dificultad fue decidir cómo construir la clave de la caché. Con argumentos simples, `JSON.stringify` funciona bien, pero no serviría para funciones que reciben objetos o valores que no se convierten a texto de forma única. Aprendí que la memorización depende de cómo identificas cada llamada.

## Evidencia y trazabilidad

- **Resultado Accepted:** 20 / 20 casos de prueba aprobados. Runtime 247 ms, memoria 114.25 MB.
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, 22:13 (hora de Guatemala, UTC-6).
- **Enlace del envío:** https://leetcode.com/problems/memoize/submissions/2209036927/
- **Capturas:** `evidencias/accepted.png` (resultado, usuario MarcoSamayoa y código del envío).
- **Commit de la solución:** `10935a17531b25b62fa95a5cdc751728f422be61` (https://github.com/Chirimingo/algorithm-challenge/commit/10935a17531b25b62fa95a5cdc751728f422be61)
- **Fecha y hora del commit:** 3 de diciembre de 2026, 22:16:46 (hora de Guatemala, UTC-6).