export const modelamientoparcial3 = [
    {
        enunciado: `Un estudiante crea dos tablas: <b>ESTUDIANTE</b> y <b>MATERIA</b>, y intenta representar la relación N:M agregando una columna <i>materia_id</i> dentro de ESTUDIANTE.<br><br>
        La estructura no permite que un estudiante tenga varias materias sin repetir sus datos.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "ESTUDIANTE debería tener una clave foránea hacia MATERIA y con eso basta..",
            "El problema se resuelve cambiando el tipo de dato de materia_id a VARCHAR.",
            "Una relación N:M no se puede representar con solo dos tablas; se necesita una tabla intermedia que contenga las claves foráneas de ambas."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un desarrollador diseña una base de datos y coloca la clave foránea en la tabla del lado <b>uno</b> de una relación 1:N.<br><br>
        Al insertar varios registros relacionados, la estructura no permite asociar un mismo registro del lado uno con varios del lado muchos.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "La relación 1:N no permite claves foráneas.",
            "La clave foránea debe ubicarse en la tabla del lado muchos, porque es ahí donde se referencia al registro único del lado uno.",
            "Debe eliminarse la clave primaria de la tabla del lado muchos."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un desarrollador intenta eliminar un registro de la tabla <b>CLIENTE</b> que tiene pedidos asociados. El sistema lo impide y muestra un error.<br><br>
        La clave foránea de PEDIDO hacia CLIENTE se definió con <b>ON DELETE RESTRICT</b>.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "RESTRICT impide la eliminación del cliente porque existen pedidos que lo referencian; es el comportamiento esperado.",
            "RESTRICT no existe en SQL.",
            "El problema se debe a que la tabla PEDIDO no tiene clave primaria."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un desarrollador necesita agregar una columna <i>correo</i> a una tabla <b>USUARIO</b> que ya tiene datos y está en funcionamiento.<br><br>
        <b>¿Qué es más probable que deba hacer?</b>`,
        opciones: [
            "Usar ALTER TABLE USUARIO ADD correo VARCHAR(100); para modificar la estructura existente sin borrar la tabla.",
            "Usar DROP TABLE USUARIO y volver a crearla desde cero.",
            "Usar SELECT * FROM USUARIO para agregar la columna."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un desarrollador ejecuta:<br><br>
        <span style="color:darkorange">
        SELECT * FROM ESTUDIANTE, MATERIA;
        </span><br><br>
        Obtiene muchas filas que no corresponden a las materias reales de cada estudiante.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "SELECT no permite consultar dos tablas.",
            "La consulta combina cada estudiante con cada materia sin relacionarlas; falta un JOIN que use la clave foránea o la tabla intermedia.",
            "Debe eliminarse la clave primaria de ESTUDIANTE."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un desarrollador necesita cambiar el tipo de dato de la columna <i>precio</i> en la tabla <b>PRODUCTO</b> de INT a DECIMAL(10,2), sin perder los datos existentes.<br><br>
        <b>¿Qué es más probable que deba hacer?</b>`,
        opciones: [
            "Usar DROP TABLE PRODUCTO y crear la tabla de nuevo con el nuevo tipo.",
            "Usar SELECT * FROM PRODUCTO para cambiar el tipo de dato.",
            "Usar ALTER TABLE PRODUCTO MODIFY precio DECIMAL(10,2); para modificar la estructura sin eliminar los datos."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un programa compila y ejecuta correctamente las consultas SQL, pero el reporte de ventas muestra totales que no coinciden con lo esperado.<br><br>
        <b>¿Qué tipo de error es más probable?</b>`,
        opciones: [
            "Error de sintaxis.",
            "Error lógico en la consulta o en la interpretación de los resultados.",
            "Error del compilador de MySQL."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un desarrollador define:<br><br>
        <span style="color:darkorange">
        CREATE TABLE PEDIDO (<br>
        &nbsp;&nbsp;&nbsp;&nbsp;id INT AUTO_INCREMENT PRIMARY KEY,<br>
        &nbsp;&nbsp;&nbsp;&nbsp;cliente_id INT NOT NULL,<br>
        &nbsp;&nbsp;&nbsp;&nbsp;total DECIMAL(10,2) CHECK (total >= 0)<br>
        );
        </span><br><br>
        <b>¿Qué es más probable que cumplan estas restricciones?</b>`,
        opciones: [
            "NOT NULL impide clientes sin referencia, CHECK evita totales negativos y AUTO_INCREMENT genera identificadores consecutivos.",
            "Las restricciones solo aumentan el tamaño de la tabla.",
            "CHECK permite valores nulos en total."
        ],
        correcta: "a"
    },
    {
        enunciado: `Un estudiante afirma que una tabla intermedia representa un objeto del mundo real, como un cliente o un producto.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "Es correcto: toda tabla representa un objeto.",
            "La tabla intermedia debe tener una sola columna.",
            "La tabla intermedia representa una conexión entre entidades, no un objeto; su función es almacenar las asociaciones mediante claves foráneas."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un desarrollador necesita obtener el promedio de ventas por cliente y escribe una consulta que devuelve el promedio general, no por cliente.<br><br>
        <b>¿Qué es más probable?</b>`,
        opciones: [
            "AVG no existe en SQL.",
            "Falta agrupar por cliente con GROUP BY para que AVG se calcule por cada grupo.",
            "Debe eliminarse la tabla de ventas."
        ],
        correcta: "b"
    }
];