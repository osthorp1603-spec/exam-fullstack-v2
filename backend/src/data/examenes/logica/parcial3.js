const preguntas = [
  {
    enunciado: `1. Convierta el siguiente número binario a decimal:<br><br>
    <span style="color:blue">101101</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "45", valor: "a" },
      { texto: "43", valor: "b" },
      { texto: "47", valor: "c" }
    ],
    nombreCampo: "p1",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `2. Convierta el siguiente número decimal a binario:<br><br>
    <span style="color:blue">45</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "101101", valor: "a" },
      { texto: "101110", valor: "b" },
      { texto: "100101", valor: "c" }
    ],
    nombreCampo: "p2",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `3. Convierta el siguiente número hexadecimal a decimal:<br><br>
    <span style="color:blue">2F</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "45", valor: "a" },
      { texto: "47", valor: "b" },
      { texto: "49", valor: "c" }
    ],
    nombreCampo: "p3",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `4. Convierta el siguiente número decimal a hexadecimal:<br><br>
    <span style="color:blue">58</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "3B", valor: "a" },
      { texto: "3A", valor: "b" },
      { texto: "2F", valor: "c" }
    ],
    nombreCampo: "p4",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `5. Realice la siguiente suma binaria:<br><br>
    <span style="color:blue">1011 + 0110</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "10000", valor: "a" },
      { texto: "10001", valor: "b" },
      { texto: "10001", valor: "c" }
    ],
    nombreCampo: "p5",
    respuestaCorrecta: "c"
  },

  {
    enunciado: `6. Realice la siguiente resta binaria:<br><br>
    <span style="color:blue">1110 - 0101</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "1000", valor: "a" },
      { texto: "1010", valor: "b" },
      { texto: "1001", valor: "c" }
    ],
    nombreCampo: "p6",
    respuestaCorrecta: "c"
  },

  {
    enunciado: `7. Realice la siguiente multiplicación binaria:<br><br>
    <span style="color:blue">101 × 11</span><br><br>
    <b>¿Cuál es el resultado correcto?</b>`,
    opciones: [
      { texto: "1111", valor: "a" },
      { texto: "1101", valor: "b" },
      { texto: "1011", valor: "c" }
    ],
    nombreCampo: "p7",
    respuestaCorrecta: "a"
  },

  {
    enunciado: `8. Un desarrollador encuentra el siguiente valor:<br><br>
    <span style="color:blue">#00FF67</span><br><br>
    <b>¿Dónde es más común encontrar este formato?</b>`,
    opciones: [
      { texto: "Direcciones IP", valor: "a" },
      { texto: "Direcciones MAC", valor: "b" },
      { texto: "Colores utilizados en diseño web", valor: "c" }
    ],
    nombreCampo: "p8",
    respuestaCorrecta: "c"
  },

  {
    enunciado: `9. Un técnico encuentra el siguiente valor:<br><br>
    <span style="color:blue">0x67576</span><br><br>
    <b>¿Qué representa más probablemente este valor?</b>`,
    opciones: [
      { texto: "Un número decimal", valor: "a" },
      { texto: "Un número hexadecimal", valor: "b" },
      { texto: "Un número binario", valor: "c" }
    ],
    nombreCampo: "p9",
    respuestaCorrecta: "b"
  },

  {
    enunciado: `10. Un técnico necesita identificar la dirección de red aplicando una operación <span style="color:blue">AND</span>.<br><br>

    Dirección IP:<br>
    <span style="color:blue">11000000.10101000.00000001.01100100</span><br><br>

    Máscara:<br>
    <span style="color:blue">11111111.11111111.11111111.00000000</span><br><br>

    <b>¿Cuál es el resultado de la operación AND?</b>`,
    opciones: [
      { texto: "11000000.10101000.00000001.11111111", valor: "a" },
      { texto: "11000000.10101000.00000001.00000000", valor: "b" },
      { texto: "11000000.10101000.00000000.00000000", valor: "c" }
    ],
    nombreCampo: "p10",
    respuestaCorrecta: "b"
  }
];