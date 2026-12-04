# 2618. Check if Object Instance of Class

- **Número oficial en LeetCode:** 2618
- **Número dentro del reto:** Semana 2, problema 02
- **URL:** https://leetcode.com/problems/check-if-object-instance-of-class/
- **Nivel:** Medium
- **Lenguaje:** JavaScript

## Comprensión del enunciado

Hay que escribir una función que reciba un valor y una clase, y devuelva `true` si el valor tiene acceso a los métodos de esa clase, incluyendo sus superclases. A diferencia de `instanceof`, también debe funcionar con valores primitivos, como `5` frente a `Number`.

- **Entradas:** un valor (`obj`) de cualquier tipo y una función de clase (`classFunction`), que puede ser `undefined`.
- **Salida:** booleano.
- **Restricciones principales:** no hay restricciones sobre los tipos de datos; `obj` o `classFunction` pueden ser `null` o `undefined`.

## Estrategia de solución

Recorro la cadena de prototipos del valor con `Object.getPrototypeOf`. En cada paso comparo el prototipo con `classFunction.prototype`. Si coincide, el valor es instancia de esa clase o de una superclase. Si la cadena llega a `null`, devuelvo `false`.

- Primero valido que `classFunction` exista; si no, devuelvo `false`.
- Mientras `obj` no sea `null` ni `undefined`, obtengo su prototipo y lo comparo.
- Si no coincide, subo un nivel en la cadena (`obj = proto`).

No uso `instanceof` porque no cubre el caso de los primitivos. Con `Object.getPrototypeOf`, JavaScript envuelve el primitivo y devuelve su prototipo (por ejemplo, `Number.prototype` para `5`).

## Complejidad temporal

O(d), donde d es la profundidad de la cadena de prototipos. En la práctica es un número pequeño (2 o 3 niveles para clases comunes), así que es casi constante.

## Complejidad espacial

O(1). Solo uso unas pocas variables auxiliares, sin estructuras que crezcan con la entrada.

## Casos relevantes

- **Caso normal:** `checkIfInstanceOf(new Dog(), Animal)` devuelve `true`, porque `Dog.prototype` tiene como prototipo a `Animal.prototype`.
- **Caso límite:** `checkIfInstanceOf(Date, Date)` devuelve `false`, porque el prototipo de la función `Date` es `Function.prototype`, no `Date.prototype`.
- **Caso particular:** `checkIfInstanceOf(5, Number)` devuelve `true`, porque el número tiene acceso a los métodos de `Number`.

## Reflexión breve

La principal dificultad fue entender por qué `instanceof` no servía para el caso de `5`, y por qué había que comparar contra `classFunction.prototype` en vez de la función misma. Aprendí que los valores primitivos también tienen acceso a métodos a través de su prototipo.

## Evidencia y trazabilidad

- **Resultado Accepted:** 311 / 311 casos de prueba aprobados. Runtime 76 ms, memoria 66.31 MB.
- **Fecha y hora del Accepted:** 3 de diciembre de 2026, 15:26 (hora de Guatemala, UTC-6).
- **Enlace del envío:** https://leetcode.com/problems/check-if-object-instance-of-class/submissions/2208925757/
- **Capturas:** `evidencias/accepted.png` (resultado y usuario MarcoSamayoa).
- **Commit de la solución:** `0f1320a42f2c01183ca42a3775348463aae185b5` (https://github.com/Chirimingo/algorithm-challenge/commit/0f1320a42f2c01183ca42a3775348463aae185b5)
- **Fecha y hora del commit:** 3 de diciembre de 2026, 15:44:36 (hora de Guatemala, UTC-6).- 
**Fecha y hora del commit:** pendiente (hora de Guatemala, UTC-6).