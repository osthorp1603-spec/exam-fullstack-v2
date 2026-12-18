export const programacionparcial3 = [
    {
        enunciado: `Un estudiante crea un formulario en <b>index.html</b> que envía datos por POST a una ruta Flask. El backend recibe los datos, calcula un total y devuelve una página con el resultado.<br><br>
        El estudiante espera que el navegador muestre el total calculado, pero en su lugar ve los marcadores <b>{{ total }}</b> sin reemplazar.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "El backend no está usando render_template con la variable total, o el nombre de la variable pasada no coincide con el marcador de la plantilla.",
            "El navegador no sabe interpretar HTML.",
            "La ruta POST no existe en Flask."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un desarrollador tiene esta estructura:<br><br>
        <span style="color:darkorange">
        proyecto/<br>
        ├── front/index.html<br>
        └── back/app.py
        </span><br><br>
        Al ejecutar <b>python app.py</b> y abrir la ruta <b>/</b>, obtiene el error <b>TemplateNotFound</b>.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Falta indicar template_folder='../front' en Flask(...), porque por defecto Flask busca las plantillas en una carpeta llamada templates junto a app.py.",
            "El archivo index.html debe estar dentro de back/.",
            "Debe eliminarse la ruta / del archivo app.py."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un estudiante escribe en <b>app.py</b>:<br><br>
        <span style="color:darkorange">
        from logica import calcular_total
        </span><br><br>
        Al ejecutar el servidor obtiene un error de importación.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Debe existir un archivo logica.py junto a app.py que defina la función calcular_total.",
            "La función calcular_total debe estar dentro de index.html.",
            "Debe cambiarse from por importar."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un desarrollador quiere que el backend rechace un formulario cuando el campo <b>nombre</b> esté vacío o contenga solo espacios.<br><br>
        <b>¿Dónde debe realizarse esa validación y por qué?</b>`,
        opciones: [
            "En el frontend, porque el navegador es quien recibe los datos del usuario.",
            "En el backend, porque la validación es parte de la lógica del negocio y el frontend solo presenta y envía.",
            "En el CSS, porque controla la apariencia del formulario."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un estudiante afirma que el navegador puede calcular el total de una compra antes de enviarlo al backend para ahorrar tiempo.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Es correcto: el navegador puede calcular y validar la lógica del negocio.",
            "El navegador solo interpreta y muestra; el cálculo y la validación corresponden al backend.",
            "El navegador puede calcular si se usa CSS."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un desarrollador necesita que los datos de un pedido se conserven después de cerrar y volver a abrir el programa.<br><br>
        <b>¿Qué tipo de almacenamiento es más adecuado?</b>`,
        opciones: [
            "Almacenamiento temporal en memoria, porque es más rápido.",
            "Almacenamiento permanente en un archivo o base de datos, porque permite recuperar la información después.",
            "No es necesario almacenar; el navegador guarda todo automáticamente."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un programa compila y se ejecuta sin errores, pero el reporte de ventas muestra totales que no coinciden con lo esperado.<br><br>
        <b>¿Qué tipo de error es más probable?</b>`,
        opciones: [
            "Error de sintaxis.",
            "Error lógico en el cálculo o en la interpretación de los resultados.",
            "Error del compilador de Python."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un desarrollador define una ruta Flask:<br><br>
        <span style="color:darkorange">
        @app.route("/convertir", methods=["POST"])<br>
        def convertir():<br>
        &nbsp;&nbsp;&nbsp;&nbsp;c = float(request.form["celsius"])<br>
        &nbsp;&nbsp;&nbsp;&nbsp;f = (c * 9/5) + 32<br>
        &nbsp;&nbsp;&nbsp;&nbsp;return render_template("resultado.html", fahrenheit=f)
        </span><br><br>
        En <b>resultado.html</b> se observa <b>{{ fahrenheit }}</b> sin reemplazar.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "El nombre de la variable pasada a render_template no coincide exactamente con el marcador de la plantilla.",
            "La fórmula de Fahrenheit está mal escrita.",
            "El método POST no permite render_template."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un estudiante tiene todo el código en <b>app.py</b>: rutas, cálculos y datos fijos. Al crecer el proyecto, un cambio en un cálculo rompe las rutas.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Debe dividir el backend en módulos (app.py, logica.py, datos.py), cada uno con una responsabilidad única.",
            "Debe eliminar todas las rutas y dejar solo una.",
            "Debe mover todo el código a index.html."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un desarrollador ejecuta una consulta y obtiene resultados, pero no sabe explicar qué representan ni qué utilidad tienen dentro del problema.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Ejecutar la consulta es suficiente; interpretar no es necesario.",
            "Falta interpretar los resultados: comprender qué representan y qué utilidad tienen dentro de la solución.",
            "Debe eliminarse la consulta y crear una tabla nueva."
        ],
        correcta: "b"
    }
];