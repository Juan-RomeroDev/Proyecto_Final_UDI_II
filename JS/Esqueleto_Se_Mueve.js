/* =========================================================
   1. Tabla de Empresas y Puestos de Trabajo (Aspiraciones) - INICIO BLOQUE 1
   ========================================================= */
const aspiracionesIniciales = [
  {
    puesto: "Technical Support Specialist (Tier 1)",
    empresa: "Sky Systems, Inc.",
  },
  { puesto: "Help Desk / Soporte IT", empresa: "Neural Soft" },
  { puesto: "Application Support", empresa: "Accenture Argentina" },
];

let aspiraciones = [...aspiracionesIniciales];

const cuerpoAspiraciones = document.getElementById("cuerpo-aspiraciones");
const buscadorAspiraciones = document.getElementById("buscador-aspiraciones");
const resumenAspiraciones = document.getElementById("resumen-aspiraciones");
const formAspiracion = document.getElementById("form-aspiracion");
const nuevoPuesto = document.getElementById("nuevo-puesto");
const nuevaEmpresa = document.getElementById("nueva-empresa");
const errorAspiracion = document.getElementById("error-aspiracion");
const botonRestaurar = document.getElementById("restaurar-aspiraciones");
const thPuesto = document.getElementById("th-puesto");
const thEmpresa = document.getElementById("th-empresa");

let columna = "puesto";
let ascendente = true;

// --- Guardar Datos en localStorage ---
const guardarAspiraciones = () => {
  localStorage.setItem("aspiraciones", JSON.stringify(aspiraciones));
};

const cargarAspiraciones = () => {
  const texto = localStorage.getItem("aspiraciones");

  if (texto === null) {
    return;
  }

  try {
    aspiraciones = JSON.parse(texto);
  } catch (error) {
    aspiraciones = [];
  }
};

const guardarOrden = () => {
  const orden = { columna: columna, ascendente: ascendente };
  localStorage.setItem("orden-aspiraciones", JSON.stringify(orden));
};

const cargarOrden = () => {
  const texto = localStorage.getItem("orden-aspiraciones");

  if (texto === null) {
    return;
  }

  try {
    const guardado = JSON.parse(texto);

    if (guardado.columna === "empresa") {
      columna = "empresa";
    }

    ascendente = guardado.ascendente === true;
  } catch (error) {
    columna = "puesto";
    ascendente = true;
  }
};

const tituloColumna = (nombre, clave) => {
  if (columna !== clave) {
    return nombre;
  }

  if (ascendente === true) {
    return nombre + " ▲";
  }

  return nombre + " ▼";
};

// --- Dibujo de la tabla -- Dibujar el DOM ---
const dibujarAspiraciones = () => {
  cuerpoAspiraciones.innerHTML = "";

  if (columna === "puesto") {
    aspiraciones.sort((a, b) => a.puesto.localeCompare(b.puesto));
  } else {
    aspiraciones.sort((a, b) => a.empresa.localeCompare(b.empresa));
  }

  if (ascendente === false) {
    aspiraciones.reverse();
  }

  thPuesto.textContent = tituloColumna("Puesto", "puesto");
  thEmpresa.textContent = tituloColumna("Empresa", "empresa");

  // --- Buscar: lee el texto escrito y lo prepara ---
  const textoBuscado = buscadorAspiraciones.value.trim().toLowerCase();
  let visibles = 0;

  aspiraciones.forEach((aspiracion, indice) => {
    // --- Buscar: Pregunta si un texto contiene a otro ---
    const coincidePuesto = aspiracion.puesto.toLowerCase().includes(textoBuscado);
    const coincideEmpresa = aspiracion.empresa.toLowerCase().includes(textoBuscado);

    if (coincidePuesto === false && coincideEmpresa === false) {
      return;
    }

    visibles = visibles + 1;

    const fila = document.createElement("tr");

    const celdaPuesto = document.createElement("td");
    celdaPuesto.textContent = aspiracion.puesto;
    fila.appendChild(celdaPuesto);

    const celdaEmpresa = document.createElement("td");
    celdaEmpresa.textContent = aspiracion.empresa;
    fila.appendChild(celdaEmpresa);

    const celdaAcciones = document.createElement("td");
    const botonQuitar = document.createElement("button");
    botonQuitar.textContent = "Quitar";
    botonQuitar.addEventListener("click", () => {
      aspiraciones.splice(indice, 1);
      guardarAspiraciones();
      dibujarAspiraciones();
    });
    celdaAcciones.appendChild(botonQuitar);
    fila.appendChild(celdaAcciones);

    cuerpoAspiraciones.appendChild(fila);
  });

  if (aspiraciones.length === 0) {
    const filaVacia = document.createElement("tr");
    filaVacia.innerHTML = "<td colspan='3'>Todavía no hay puestos cargados</td>";
    cuerpoAspiraciones.appendChild(filaVacia);
  } else if (visibles === 0) {
    const filaVacia = document.createElement("tr");
    filaVacia.innerHTML = "<td colspan='3'>No hay coincidencias con la búsqueda</td>";
    cuerpoAspiraciones.appendChild(filaVacia);
  }

  let sustantivo = "puestos";
  if (aspiraciones.length === 1) {
    sustantivo = "puesto";
  }

  resumenAspiraciones.textContent =
    "Mostrando " + visibles + " de " + aspiraciones.length + " " + sustantivo;
};

// --- Ordenar por columna ---
const ordenarPor = (nuevaColumna) => {
  if (columna === nuevaColumna) {
    ascendente = !ascendente;
  } else {
    columna = nuevaColumna;
    ascendente = true;
  }
  guardarOrden();
  dibujarAspiraciones();
};

// --- Agregar existeAspiracion ---
const existeAspiracion = (puesto, empresa) => {
  let existe = false;

  aspiraciones.forEach((aspiracion) => {
    const mismoPuesto = aspiracion.puesto.toLowerCase() === puesto.toLowerCase();
    const mismaEmpresa = aspiracion.empresa.toLowerCase() === empresa.toLowerCase();

    if (mismoPuesto === true && mismaEmpresa === true) {
      existe = true;
    }
  });

  return existe;
};

// -- Agregar un puesto submit ---
formAspiracion.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const puesto = nuevoPuesto.value.trim();
  const empresa = nuevaEmpresa.value.trim();

  if (puesto === "" || empresa === "") {
    errorAspiracion.textContent = "Completá el puesto y la empresa";
    return;
  }

  if (existeAspiracion(puesto, empresa) === true) {
    errorAspiracion.textContent = "Ya tenés ese puesto cargado en esa empresa";
    return;
  }

  aspiraciones.push({ puesto: puesto, empresa: empresa });
  nuevoPuesto.value = "";
  nuevaEmpresa.value = "";
  errorAspiracion.textContent = "";
  guardarAspiraciones();
  dibujarAspiraciones();
});

const limpiarAvisoAlta = () => {
  errorAspiracion.textContent = "";
};

nuevoPuesto.addEventListener("input", limpiarAvisoAlta);
nuevaEmpresa.addEventListener("input", limpiarAvisoAlta);

// --- Buscar ---
buscadorAspiraciones.addEventListener("input", dibujarAspiraciones);

// -- Ordenar por columna --
thPuesto.addEventListener("click", () => {
  ordenarPor("puesto");
});

thEmpresa.addEventListener("click", () => {
  ordenarPor("empresa");
});

const restaurarAspiraciones = () => {
  aspiraciones = [...aspiracionesIniciales];
  errorAspiracion.textContent = "";
  guardarAspiraciones();
  dibujarAspiraciones();
};

botonRestaurar.addEventListener("click", restaurarAspiraciones);

// --- Arranque ---
cargarOrden();
cargarAspiraciones();
dibujarAspiraciones();

/* FIN BLOQUE 1 */

/* =========================================================
   2. Validacion del Formulario de Contacto - INICIO BLOQUE 2
   ========================================================= */
const formulario = document.getElementById("form-contacto");
const correo = document.getElementById("correo");
const nombre = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const errorCorreo = document.getElementById("error-correo");
const errorNombre = document.getElementById("error-nombre");
const errorMensaje = document.getElementById("error-mensaje");
const resultadoForm = document.getElementById("resultado-form");

const marcarError = (campo, lugar, texto) => {
  campo.classList.add("error");
  lugar.textContent = texto;
};

const limpiarError = (campo, lugar) => {
  campo.classList.remove("error");
  lugar.textContent = "";
};

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  limpiarError(correo, errorCorreo);
  limpiarError(nombre, errorNombre);
  limpiarError(mensaje, errorMensaje);
  resultadoForm.textContent = "";

  let hayErrores = false;
  let primerCampoConError = null;

  if (correo.value.trim() === "") {
    marcarError(correo, errorCorreo, "Escribí tu correo");
    hayErrores = true;
    primerCampoConError = correo;
  }

  if (nombre.value.trim().length < 3) {
    marcarError(nombre, errorNombre, "El nombre debe tener al menos 3 letras");
    hayErrores = true;
    if (primerCampoConError === null) {
      primerCampoConError = nombre;
    }
  }

  if (mensaje.value.trim().length < 3) {
    marcarError(mensaje, errorMensaje, "Escribí un mensaje de al menos 3 letras");
    hayErrores = true;
    if (primerCampoConError === null) {
      primerCampoConError = mensaje;
    }
  }

  if (hayErrores) {
    if (primerCampoConError !== null) {
      primerCampoConError.focus();
    }
    return;
  }

  resultadoForm.textContent = "Mensaje enviado, gracias " + nombre.value.trim();
  correo.value = "";
  nombre.value = "";
  mensaje.value = "";
  nombre.focus();
});

correo.addEventListener("input", () => {
  limpiarError(correo, errorCorreo);
});

nombre.addEventListener("input", () => {
  limpiarError(nombre, errorNombre);
});

mensaje.addEventListener("input", () => {
  limpiarError(mensaje, errorMensaje);
});

/* FIN BLOQUE 2 */
