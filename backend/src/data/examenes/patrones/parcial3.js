export const patronesparcial3 = [
    {
        enunciado: `Un estudiante construyó un diagrama de actividad para una compra en supermercado.<br><br>
        El flujo quedó así:<br><br>
        <span style="color:darkorange">
        Inicio → Selección de productos → Pago → Factura → Fin
        </span><br><br>
        El escenario establece que después del pago se debe verificar si la transacción fue aprobada.<br><br>
        <span style="color:blue">¿Pago aprobado?</span><br><br>
        <b>¿Qué elemento hace falta en el diagrama?</b>`,
        opciones: [
            "Una clase que almacene los productos seleccionados.",
            "Un nodo de decisión para representar los posibles resultados del pago.",
            "Un actor que represente al sistema de facturación."
        ],
        correcta: "b"
    },
    {
        enunciado: `Un estudiante elaboró un diagrama de actividad para el registro en una plataforma educativa.<br><br>
        El flujo quedó así:<br><br>
        <span style="color:darkorange">
        Inicio → Ingreso de datos → Creación de cuenta → Envío de confirmación → Fin
        </span><br><br>
        El escenario establece que antes de crear la cuenta se debe comprobar que todos los datos estén completos.<br><br>
        <span style="color:blue">¿Datos completos?</span><br><br>
        <b>¿Qué debe incorporar el estudiante?</b>`,
        opciones: [
            "Una actividad que elimine los datos ingresados por el usuario.",
            "Un actor adicional que se encargue de crear la cuenta.",
            "Una decisión que permita validar los datos antes de crear la cuenta."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un estudiante creó un diagrama de secuencia para una biblioteca virtual.<br><br>
        El proceso quedó así:<br><br>
        <span style="color:darkorange">
        Estudiante → Plataforma → Descarga del libro → Consulta de disponibilidad
        </span><br><br>
        El escenario indica que primero se debe consultar la disponibilidad del libro y después permitir su descarga.<br><br>
        <b>¿Qué debe corregir el estudiante?</b>`,
        opciones: [
            "Cambiar el nombre de la clase Estudiante.",
            "Organizar las interacciones según el orden correcto del proceso.",
            "Eliminar la consulta de disponibilidad del libro."
        ],
        correcta: "b"
    },
    {
        enunciado: `En un sistema hospitalario el flujo quedó así:<br><br>
        <span style="color:darkorange">
        Paciente selecciona horario → Sistema consulta disponibilidad → Sistema registra cita
        </span><br><br>
        El escenario establece que primero se deben consultar los horarios disponibles y después el paciente puede seleccionar uno.<br><br>
        <b>¿Qué debe corregir el estudiante?</b>`,
        opciones: [
            "Consultar los horarios disponibles antes de permitir su selección.",
            "Eliminar la selección de horarios del proceso.",
            "Registrar la cita antes de consultar la disponibilidad."
        ],
        correcta: "a"
    },
    {
        enunciado: `En el desarrollo de un videojuego se tiene la siguiente clase Personaje:<br><br>
        <span style="color:darkorange">
        nombre<br>
        vida<br>
        arma<br>
        nivel<br>
        energia
        </span><br><br>
        Sin embargo, en el código Python la clase solamente contiene:<br><br>
        <span style="color:darkorange">
        nombre<br>
        vida<br>
        arma
        </span><br><br>
        <b>¿Cuál es el problema?</b>`,
        opciones: [
            "La clase tiene atributos adicionales que no deberían utilizarse.",
            "La clase debería convertirse en un diagrama de secuencia.",
            "El código no incluye todos los atributos definidos para la clase."
        ],
        correcta: "c"
    },
    {
        enunciado: `El constructor de la clase Personaje en Python recibe los siguientes parámetros:<br><br>
        <span style="color:darkorange">
        nombre, vida, arma
        </span><br><br>
        Sin embargo, el diseño actualizado de la clase establece que también debe recibir:<br><br>
        <span style="color:blue">
        nivel, energia
        </span><br><br>
        <b>¿Qué debe hacer el desarrollador?</b>`,
        opciones: [
            "Eliminar todos los atributos anteriores de la clase.",
            "Actualizar el constructor para recibir e inicializar los nuevos atributos.",
            "Crear un diagrama de actividad para reemplazar el constructor."
        ],
        correcta: "b"
    },
    {
        enunciado: `El diseño de la clase Personaje establece que debe existir el método:<br><br>
        <span style="color:blue">
        mostrar_estado()
        </span><br><br>
        Durante las pruebas, el programa intenta ejecutar este método, pero Python genera un error porque no lo encuentra en la clase.<br><br>
        <b>¿Cuál es la causa más probable?</b>`,
        opciones: [
            "El método fue definido correctamente, pero el programa no necesita ejecutarlo.",
            "El constructor tiene demasiados parámetros.",
            "El método no fue implementado en la clase Personaje."
        ],
        correcta: "c"
    },
    {
        enunciado: `En un sistema de videojuego se tiene un diagrama de casos de uso que representa las funcionalidades disponibles para el usuario.<br><br>
        Entre los casos de uso definidos se encuentran:<br><br>
        <span style="color:darkorange">
        Iniciar partida<br>
        Seleccionar personaje<br>
        Consultar estadísticas<br>
        Guardar partida
        </span><br><br>
        Sin embargo, en el diagrama solamente aparecen los casos de uso Iniciar partida y Seleccionar personaje.<br><br>
        <b>¿Qué debe corregir el estudiante?</b>`,
        opciones: [
            "Eliminar el actor que representa al jugador.",
            "Agregar los casos de uso que faltan para representar todas las funcionalidades solicitadas.",
            "Convertir cada caso de uso en un atributo de la clase Personaje."
        ],
        correcta: "b"
    },
    {
        enunciado: `La empresa exige que el proyecto Python tenga la siguiente estructura:<br><br>
        <span style="color:darkorange">
        videojuego/<br>
        ├── main.py<br>
        ├── modelos/personaje.py<br>
        └── factory/personaje_factory.py
        </span><br><br>
        Sin embargo, el estudiante escribió la clase Personaje y la clase PersonajeFactory directamente dentro del archivo main.py.<br><br>
        <b>¿Qué debe corregir el estudiante?</b>`,
        opciones: [
            "Cambiar los nombres de los atributos de la clase Personaje.",
            "Eliminar el archivo main.py porque no debe existir en Python.",
            "Separar las clases en los archivos y carpetas establecidos por la empresa."
        ],
        correcta: "c"
    },
    {
        enunciado: `Un desarrollador escribió bloques de código repetidos en varios archivos para mostrar el nombre, la vida, el arma, el nivel y la energía de un personaje.<br><br>
        La guía del proyecto establece que toda esa información debe mostrarse mediante un único método llamado:<br><br>
        <span style="color:blue">
        mostrar_estado()
        </span><br><br>
        <b>¿Qué principio de programación se está incumpliendo?</b>`,
        opciones: [
            "El principio de herencia, porque todos los personajes deben tener diferentes clases.",
            "El principio DRY, porque se está repitiendo código que podría reutilizarse mediante un método.",
            "El patrón Factory, porque todos los métodos deben estar en archivos separados."
        ],
        correcta: "b"
    }
];