
export const patronesparcial3 = [
  {
    enunciado: `1. Un estudiante construyó un diagrama de actividad para una compra en supermercado.<br><br>
    El flujo quedó así:<br><br>
    <span style="color:darkorange">
    Inicio → Selección de productos → Pago → Factura → Fin
    </span><br><br>
    El escenario establece que después del pago se debe verificar si la transacción fue aprobada.<br><br>
    <span style="color:blue">¿Pago aprobado?</span><br><br>
    <b>¿Qué elemento hace falta en el diagrama?</b>`,
    opciones: [
      { texto: "Un nodo de decisión para representar los posibles resultados del pago.", valor: "a" },
      { texto: "Una clase que almacene los productos seleccionados.", valor: "b" },
      { texto: "Un actor que represente al sistema de facturación.", valor: "c" }
    ],
    nombreCampo: "p1",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `2. Un estudiante elaboró un diagrama de actividad para el registro en una plataforma educativa.<br><br>
    El flujo quedó así:<br><br>
    <span style="color:darkorange">
    Inicio → Ingreso de datos → Creación de cuenta → Envío de confirmación → Fin
    </span><br><br>
    El escenario establece que antes de crear la cuenta se debe comprobar que todos los datos estén completos.<br><br>
    <span style="color:blue">¿Datos completos?</span><br><br>
    <b>¿Qué debe incorporar el estudiante?</b>`,
    opciones: [
      { texto: "Una decisión que permita validar los datos antes de crear la cuenta.", valor: "a" },
      { texto: "Una actividad que elimine los datos ingresados por el usuario.", valor: "b" },
      { texto: "Un actor adicional que se encargue de crear la cuenta.", valor: "c" }
    ],
    nombreCampo: "p2",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `3. Un estudiante creó un diagrama de secuencia para una biblioteca virtual.<br><br>
    El proceso quedó así:<br><br>
    <span style="color:darkorange">
    Estudiante → Plataforma → Descarga del libro → Consulta de disponibilidad
    </span><br><br>
    El escenario indica que primero se debe consultar la disponibilidad del libro y después permitir su descarga.<br><br>
    <b>¿Qué debe corregir el estudiante?</b>`,
    opciones: [
      { texto: "Cambiar el nombre de la clase Estudiante.", valor: "a" },
      { texto: "Organizar las interacciones según el orden correcto del proceso.", valor: "b" },
      { texto: "Eliminar la consulta de disponibilidad del libro.", valor: "c" }
    ],
    nombreCampo: "p3",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `4. En un sistema hospitalario el flujo quedó así:<br><br>
    <span style="color:darkorange">
    Paciente selecciona horario → Sistema consulta disponibilidad → Sistema registra cita
    </span><br><br>
    El escenario establece que primero se deben consultar los horarios disponibles y después el paciente puede seleccionar uno.<br><br>
    <b>¿Qué debe corregir el estudiante?</b>`,
    opciones: [
      { texto: "Eliminar la selección de horarios del proceso.", valor: "a" },
      { texto: "Consultar los horarios disponibles antes de permitir su selección.", valor: "b" },
      { texto: "Registrar la cita antes de consultar la disponibilidad.", valor: "c" }
    ],
    nombreCampo: "p4",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `5. En el desarrollo de un videojuego se tiene la siguiente clase Personaje:<br><br>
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
      { texto: "La clase tiene atributos adicionales que no deberían utilizarse.", valor: "a" },
      { texto: "El código no incluye todos los atributos definidos para la clase.", valor: "b" },
      { texto: "La clase debería convertirse en un diagrama de secuencia.", valor: "c" }
    ],
    nombreCampo: "p5",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `6. El constructor de la clase Personaje en Python recibe los siguientes parámetros:<br><br>
    <span style="color:darkorange">
    nombre, vida, arma
    </span><br><br>
    Sin embargo, el diseño actualizado de la clase establece que también debe recibir:<br><br>
    <span style="color:blue">
    nivel, energia
    </span><br><br>
    <b>¿Qué debe hacer el desarrollador?</b>`,
    opciones: [
      { texto: "Actualizar el constructor para recibir e inicializar los nuevos atributos.", valor: "a" },
      { texto: "Eliminar todos los atributos anteriores de la clase.", valor: "b" },
      { texto: "Crear un diagrama de actividad para reemplazar el constructor.", valor: "c" }
    ],
    nombreCampo: "p6",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `7. El diseño de la clase Personaje establece que debe existir el método:<br><br>
    <span style="color:blue">
    mostrar_estado()
    </span><br><br>
    Durante las pruebas, el programa intenta ejecutar este método, pero Python genera un error porque no lo encuentra en la clase.<br><br>
    <b>¿Cuál es la causa más probable?</b>`,
    opciones: [
      { texto: "El método fue definido correctamente, pero el programa no necesita ejecutarlo.", valor: "a" },
      { texto: "El método no fue implementado en la clase Personaje.", valor: "b" },
      { texto: "El constructor tiene demasiados parámetros.", valor: "c" }
    ],
    nombreCampo: "p7",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `8. En un sistema de videojuego se tiene un diagrama de casos de uso que representa las funcionalidades disponibles para el usuario.<br><br>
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
      { texto: "Agregar los casos de uso que faltan para representar todas las funcionalidades solicitadas.", valor: "a" },
      { texto: "Eliminar el actor que representa al jugador.", valor: "b" },
      { texto: "Convertir cada caso de uso en un atributo de la clase Personaje.", valor: "c" }
    ],
    nombreCampo: "p8",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `9. La empresa exige que el proyecto Python tenga la siguiente estructura:<br><br>
    <span style="color:darkorange">
    videojuego/<br>
    ├── main.py<br>
    ├── modelos/personaje.py<br>
    └── factory/personaje_factory.py
    </span><br><br>
    Sin embargo, el estudiante escribió la clase Personaje y la clase PersonajeFactory directamente dentro del archivo main.py.<br><br>
    <b>¿Qué debe corregir el estudiante?</b>`,
    opciones: [
      { texto: "Cambiar los nombres de los atributos de la clase Personaje.", valor: "a" },
      { texto: "Separar las clases en los archivos y carpetas establecidos por la empresa.", valor: "b" },
      { texto: "Eliminar el archivo main.py porque no debe existir en Python.", valor: "c" }
    ],
    nombreCampo: "p9",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `10. Un desarrollador escribió bloques de código repetidos en varios archivos para mostrar el nombre, la vida, el arma, el nivel y la energía de un personaje.<br><br>
    La guía del proyecto establece que toda esa información debe mostrarse mediante un único método llamado:<br><br>
    <span style="color:blue">
    mostrar_estado()
    </span><br><br>
    <b>¿Qué principio de programación se está incumpliendo?</b>`,
    opciones: [
      { texto: "El principio DRY, porque se está repitiendo código que podría reutilizarse mediante un método.", valor: "a" },
      { texto: "El principio de herencia, porque todos los personajes deben tener diferentes clases.", valor: "b" },
      { texto: "El patrón Factory, porque todos los métodos deben estar en archivos separados.", valor: "c" }
    ],
    nombreCampo: "p10",
    respuestaCorrecta: "a"
  }
];
