export const patronesparcial3 = [
  {
    enunciado: `Un estudiante construyó un diagrama de actividad para una compra en supermercado.

El flujo quedó así:

Inicio → Selección de productos → Pago → Factura → Fin

El escenario establece que después del pago se debe verificar si la transacción fue aprobada.

¿Pago aprobado?

¿Qué elemento hace falta en el diagrama?`,
    opciones: [
      { texto: "Un nodo de decisión para representar los posibles resultados del pago.", valor: "a" },
      { texto: "Una clase que almacene los productos seleccionados.", valor: "b" },
      { texto: "Un actor que represente al sistema de facturación.", valor: "c" }
    ],
    nombreCampo: "p1",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `Un estudiante elaboró un diagrama de actividad para el registro en una plataforma educativa.

El flujo quedó así:

Inicio → Ingreso de datos → Creación de cuenta → Envío de confirmación → Fin

El escenario establece que antes de crear la cuenta se debe comprobar que todos los datos estén completos.

¿Datos completos?

¿Qué debe incorporar el estudiante?`,
    opciones: [
      { texto: "Una decisión que permita validar los datos antes de crear la cuenta.", valor: "a" },
      { texto: "Una actividad que elimine los datos ingresados por el usuario.", valor: "b" },
      { texto: "Un actor adicional que se encargue de crear la cuenta.", valor: "c" }
    ],
    nombreCampo: "p2",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `Un estudiante creó un diagrama de secuencia para una biblioteca virtual.

El proceso quedó así:

Estudiante → Plataforma → Descarga del libro → Consulta de disponibilidad

El escenario indica que primero se debe consultar la disponibilidad del libro y después permitir su descarga.

¿Qué debe corregir el estudiante?`,
    opciones: [
      { texto: "Cambiar el nombre de la clase Estudiante.", valor: "a" },
      { texto: "Organizar las interacciones según el orden correcto del proceso.", valor: "b" },
      { texto: "Eliminar la consulta de disponibilidad del libro.", valor: "c" }
    ],
    nombreCampo: "p3",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `En un sistema hospitalario el flujo quedó así:

Paciente selecciona horario → Sistema consulta disponibilidad → Sistema registra cita

El escenario establece que primero se deben consultar los horarios disponibles y después el paciente puede seleccionar uno.

¿Qué debe corregir el estudiante?`,
    opciones: [
      { texto: "Eliminar la selección de horarios del proceso.", valor: "a" },
      { texto: "Consultar los horarios disponibles antes de permitir su selección.", valor: "b" },
      { texto: "Registrar la cita antes de consultar la disponibilidad.", valor: "c" }
    ],
    nombreCampo: "p4",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `En el desarrollo de un videojuego se tiene la siguiente clase Personaje:

nombre
vida
arma
nivel
energia

Sin embargo, en el código Python la clase solamente contiene:

nombre
vida
arma

¿Cuál es el problema?`,
    opciones: [
      { texto: "La clase tiene atributos adicionales que no deberían utilizarse.", valor: "a" },
      { texto: "El código no incluye todos los atributos definidos para la clase.", valor: "b" },
      { texto: "La clase debería convertirse en un diagrama de secuencia.", valor: "c" }
    ],
    nombreCampo: "p5",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `El constructor de la clase Personaje en Python recibe los siguientes parámetros:

nombre, vida, arma

Sin embargo, el diseño actualizado de la clase establece que también debe recibir:

nivel, energia

¿Qué debe hacer el desarrollador?`,
    opciones: [
      { texto: "Actualizar el constructor para recibir e inicializar los nuevos atributos.", valor: "a" },
      { texto: "Eliminar todos los atributos anteriores de la clase.", valor: "b" },
      { texto: "Crear un diagrama de actividad para reemplazar el constructor.", valor: "c" }
    ],
    nombreCampo: "p6",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `El diseño de la clase Personaje establece que debe existir el método:

mostrar_estado()

Durante las pruebas, el programa intenta ejecutar este método, pero Python genera un error porque no lo encuentra en la clase.

¿Cuál es la causa más probable?`,
    opciones: [
      { texto: "El método fue definido correctamente, pero el programa no necesita ejecutarlo.", valor: "a" },
      { texto: "El método no fue implementado en la clase Personaje.", valor: "b" },
      { texto: "El constructor tiene demasiados parámetros.", valor: "c" }
    ],
    nombreCampo: "p7",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `En un sistema de videojuego se tiene un diagrama de casos de uso que representa las funcionalidades disponibles para el usuario.

Entre los casos de uso definidos se encuentran:

Iniciar partida
Seleccionar personaje
Consultar estadísticas
Guardar partida

Sin embargo, en el diagrama solamente aparecen los casos de uso Iniciar partida y Seleccionar personaje.

¿Qué debe corregir el estudiante?`,
    opciones: [
      { texto: "Agregar los casos de uso que faltan para representar todas las funcionalidades solicitadas.", valor: "a" },
      { texto: "Eliminar el actor que representa al jugador.", valor: "b" },
      { texto: "Convertir cada caso de uso en un atributo de la clase Personaje.", valor: "c" }
    ],
    nombreCampo: "p8",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `La empresa exige que el proyecto Python tenga la siguiente estructura:

videojuego/
├── main.py
├── modelos/personaje.py
└── factory/personaje_factory.py

Sin embargo, el estudiante escribió la clase Personaje y la clase PersonajeFactory directamente dentro del archivo main.py.

¿Qué debe corregir el estudiante?`,
    opciones: [
      { texto: "Cambiar los nombres de los atributos de la clase Personaje.", valor: "a" },
      { texto: "Separar las clases en los archivos y carpetas establecidos por la empresa.", valor: "b" },
      { texto: "Eliminar el archivo main.py porque no debe existir en Python.", valor: "c" }
    ],
    nombreCampo: "p9",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `Un desarrollador escribió bloques de código repetidos en varios archivos para mostrar el nombre, la vida, el arma, el nivel y la energía de un personaje.

La guía del proyecto establece que toda esa información debe mostrarse mediante un único método llamado:

mostrar_estado()

¿Qué principio de programación se está incumpliendo?`,
    opciones: [
      { texto: "El principio DRY, porque se está repitiendo código que podría reutilizarse mediante un método.", valor: "a" },
      { texto: "El principio de herencia, porque todos los personajes deben tener diferentes clases.", valor: "b" },
      { texto: "El patrón Factory, porque todos los métodos deben estar en archivos separados.", valor: "c" }
    ],
    nombreCampo: "p10",
    respuestaCorrecta: "a"
  }
];