export const fundamentosProgramacionParcial3 = [
    {
        enunciado: `Un programa debe mostrar los números del 1 al 5. El desarrollador escribe:<br><br>
        <span style="color:darkorange">
        int i = 1;<br>
        while (i <= 5) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        }
        </span><br><br>
        El programa no termina nunca.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "La condición debería usar i < 5.",
            "La variable de control nunca cambia y el ciclo no tiene salida.",
            "cout provoca el problema."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un estudiante escribe:<br><br>
        <span style="color:darkorange">
        for (int i = 0; i <= 5; i++) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        }
        </span><br><br>
        Esperaba mostrar del 0 al 4, pero muestra un número adicional.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "El ciclo está recorriendo una posición adicional por usar <= en lugar de <.",
            "La variable i debería ser string.",
            "El for no permite incrementos."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un programa pide una edad válida entre 18 y 65 años. La validación usa:<br><br>
        <span style="color:darkorange">
        while (edad < 18 && edad > 65) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;...<br>
        }
        </span><br><br>
        Sin embargo, acepta edades inválidas.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "while no sirve para validar datos.",
            "Las edades deben almacenarse como texto.",
            "La condición nunca puede cumplirse porque una edad no puede ser menor que 18 y mayor que 65 al mismo tiempo."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un desarrollador quiere que un menú se muestre <b>al menos una vez</b> y luego se repita mientras el usuario no elija salir.<br><br>
        <b>¿Qué estructura es más adecuada?</b>`,
        opciones: [
            "do-while, porque ejecuta el bloque al menos una vez antes de evaluar la condición.",
            "for, porque siempre ejecuta el bloque una sola vez.",
            "while, porque evalúa la condición antes de ejecutar."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un programa usa:<br><br>
        <span style="color:darkorange">
        int i = 0;<br>
        do {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        } while (i < 5);
        </span><br><br>
        El programa no termina.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "do-while nunca evalúa la condición.",
            "Falta actualizar la variable de control dentro del ciclo.",
            "cout impide que la condición se evalúe."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un estudiante escribe:<br><br>
        <span style="color:darkorange">
        for (int i = 10; i >= 1; i--) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        }
        </span><br><br>
        El programa funciona correctamente.<br><br>
        <b>¿Qué hace este ciclo?</b>`,
        opciones: [
            "Muestra los números del 1 al 10 en orden ascendente.",
            "No muestra nada porque la condición es falsa.",
            "Muestra los números del 10 al 1 en orden descendente."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un programa compila y se ejecuta sin errores, pero el resultado no coincide con lo esperado en el conteo de un ciclo.<br><br>
        <b>¿Qué tipo de error es más probable?</b>`,
        opciones: [
            "Error de sintaxis.",
            "Error lógico.",
            "Error de compilador."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un estudiante ejecuta:<br><br>
        <span style="color:darkorange">
        int i = 0;<br>
        while (i < 3) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        &nbsp;&nbsp;&nbsp;&nbsp;i++;<br>
        }
        </span><br><br>
        El programa muestra <b>012</b>.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "El ciclo se ejecuta 3 veces correctamente.",
            "El ciclo es infinito.",
            "El ciclo nunca se ejecuta."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un programa contiene:<br><br>
        <span style="color:darkorange">
        int i = 0;<br>
        while (i < 5) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        &nbsp;&nbsp;&nbsp;&nbsp;i = i;<br>
        }
        </span><br><br>
        El programa no termina.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "La condición debería usar >=.",
            "cout provoca el problema.",
            "La variable de control no cambia realmente, por lo que el ciclo no tiene salida."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un desarrollador necesita recorrer los números del 1 al 100 y mostrar solo los pares. Escribe:<br><br>
        <span style="color:darkorange">
        for (int i = 1; i <= 100; i++) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;if (i % 2 == 0) {<br>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;cout << i;<br>
        &nbsp;&nbsp;&nbsp;&nbsp;}<br>
        }
        </span><br><br>
        Durante una revisión se solicita optimizarlo sin cambiar el resultado.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Debe eliminarse el if.",
            "Puede mejorarse incrementando de 2 en 2 (i += 2) para evitar iteraciones innecesarias.",
            "Debe cambiarse a do-while."
        ],
        correcta: "b"
    }
];