const PasswordMin = 5;
let sistema = new Sistema();
sistema.iniciarDatosPrueba();

//inicializo mi pagina
window.addEventListener("load", inicializar);

//muestro el menu principal por donde se van a manejar
function inicializar() {
  ocultarSecciones();

  //muestro lo que primero quiero que se vea en mi pagina
  document.querySelector("#inicio").style.display = "block";

  document
    .querySelector("#btnVolver")
    .addEventListener("click", volver_Al_Inicio);

  //dejo precargado un usuario
  document.querySelector("#txtNombreDeUsuarioDeInicioSesion").value = "raul2";
  document.querySelector("#txtContraseñaDeInicioSesion").value = "Patitofeo2";

  iniciarBotonesDeNavegacion();
  ocultarNavegacion();
  ocultarAux();
  //cargo los selects de la encuesta de censos
  sistema.cargarSelectDepartamentos();
  sistema.cargarSelectOcupaciones();
}
//-----------------------------------------------------------------------------------------------------------------------
//estas funciones son de movimiento dentro de la pagina y de dinamismo entre ellas

//esta funcion recorre los botones de navegacion y segun su data pagina, llevan a una seccion o otra
function navegador() {
  let paginaQueQuieroMostrar = this.getAttribute("data-pagina");

  //Oculto todas las secciones
  ocultarSecciones();
  //Una vez que todas las secciones se ocultaron, muestro solo la que me interesa
  document.querySelector("#" + paginaQueQuieroMostrar).style.display = "block";
}

//esta funcion es la encargada de devolverme una persona si la hay censada o no
function Buscar_Persona_Por_Cedula() {
  let cedulaCenso = document.querySelector("#txtCedulaBuscar").value;
  //llamo a la funcion obtener persona por cedula y esta me devuelve o null o la persona encontrada
  let persona = sistema.obtenerPersonaPorCedula(cedulaCenso);

  if (persona === null) {
    document.querySelector("#pErrorBuscarPersonas").innerHTML =
      "* no existe persona u o censo para esa cedula";
  } else {
    document.querySelector("#txtNombreCenso").value = persona.nombre;
    document.querySelector("#txtApellidoCenso").value = persona.apellido;
    document.querySelector("#txtEdadCenso").value = persona.edad;
    document.querySelector("#txtCICenso").value = persona.cedula;
    document.querySelector("#txtSelectDepartamentoPersonaCenso").value =
      persona.departamento;
    document.querySelector("#txtOcupacionPersonaCenso").value =
      persona.ocupacion;

    document.querySelector("#pErrorBuscarPersonas").innerHTML = "";

    mostrarEnceuestaCenso();
  }
}
document
  .querySelector("#btnBuscarPersona")
  .addEventListener("click", Buscar_Persona_Por_Cedula);

//esta funcion lleva a mostrar el menu del buscador de personas / censos
function viajar_A_Buscar_Personas() {
  mostrar_Buscador_Personas();
}
document
  .querySelector("#viajarABuscarPersonas")
  .addEventListener("click", viajar_A_Buscar_Personas);

//esta funcion me muestra el menu del buscar personas o censos
function mostrar_Buscador_Personas() {
  ocultarSecciones();
  mostrarNavegacion();
  mostrarAux();
  document.querySelector("#menuBuscadorPersonas").style.display = "block";
}

// esta funcion lleva a la seccion de iniciar sesion (PERFIL CENSISTA)
function viajar_A_Iniciar_Sesion() {
  document.querySelector("#pErrorIniciarSesion").value = "";
  //oculto todo lo que no quiero mostrar, en este caso solo quiero que vea la seccion de iniciar sesio
  ocultarSecciones();
  ocultarNavegacion();
  mostrarAux();

  document.querySelector("#btnLogout").style.display = "none";
  document.querySelector("#inicioDeSesion").style.display = "block";
  document.querySelector("#btnVolver").style.display = "block";
  document.querySelector("#btnVolver2").style.display = "none";
}
document
  .querySelector("#btnViajarAIniciarSesion")
  .addEventListener("click", viajar_A_Iniciar_Sesion);

//esta funcion lleva a la seccion de creado de perfil (PERFIL CENCISTA)
function viajar_A_Crear_Perfil() {
  mostrarCrearPerfil();
}
document
  .querySelector("#btnViajarACrearPerfil")
  .addEventListener("click", viajar_A_Crear_Perfil);

//esta funcion me muestra la seccion de crear perfil
function mostrarCrearPerfil() {
  //oculto todo lo que no quiero mostrar, en este caso solo quiero que vea la seccion de crear perfil
  ocultarSecciones();
  ocultarNavegacion();
  mostrarAux();

  //oculto el logout y el boton de volver al menu
  document.querySelector("#btnLogout").style.display = "none";
  document.querySelector("#btnVolver2").style.display = "none";

  //aca muestro la seccion de creado de perfil
  document.querySelector("#crearPerfil").style.display = "block";
}

//esta funcion me devuleve de la encuesta del censo hacia el menu principal
function volver_Al_Menu() {
  mostrar_Menu_Principal();
}
document.querySelector("#btnVolver2").addEventListener("click", volver_Al_Menu);

function mostrar_Menu_Principal() {
  ocultarSecciones();
  mostrarNavegacion();
  mostrarAux();

  //oculto el boton que me devuelve al incio y solo muetro el que me devuelve al menu
  document.querySelector("#btnVolver").style.display = "none";
  document.querySelector("#btnVolver2").style.display = "none";
  document.querySelector("#menuPrincipal").style.display = "block";
  document.querySelector("#btnLogout").style.display = "block";
  document.querySelector("#txtCedulaBuscar").value = "";
}

//esta funcion lleva a la seccion de encuesta del censo 2023
function viajar_A_Encuesta_Censo() {
  mostrarEnceuestaCenso();
}
document
  .querySelector("#btnViajarAEncuesta")
  .addEventListener("click", viajar_A_Encuesta_Censo);

//este boton es el que va a la encuesta cuando el censista va a censar a alguien
document
  .querySelector("#btnMenuPrincipalViajarAEncuesta")
  .addEventListener("click", viajar_A_Encuesta_Censo);

//esat funcion me muestra el censo
function mostrarEnceuestaCenso() {
  //oculto todo lo que no quiero mostrar, en este caso solo quiero que vea la seccion de la encuesta
  ocultarNavegacion();
  mostrarAux();
  ocultarSecciones();

  //oculto el boton de logout ya que esta funcion es del censista
  document.querySelector("#btnLogout").style.display = "none";

  document.querySelector("#btnVolver2").style.display = "none";

  //aca muestro la seccion de la encuesta
  document.querySelector("#encuestaCenso").style.display = "block";

  //si hay un usuario logueado, que me muestre el boton de volver al menu cuando
  //estoy en la enceusta de censo, sino que me muestre el de volver al incio
  let censista = sistema.obtenerCensistaActual();

  if (censista === null) {
    document.querySelector("#btnVolver2").style.display = "none";
    ocultarDivCensistaDelEncuestaCenso();
  } else {
    document.querySelector("#btnVolver2").style.display = "block";
    mostrarDivCensistaDelEncuestaCenso();
  }
}

//funcion de cerrar sesion e volver al iniciar sesion
function logout() {
  ocultarNavegacion();
  ocultarAux();
  ocultarSecciones();
  limpiar_Campos_Censo();
  limpiar_Iniciar_Sesion();
  limpiar_Inputs_Crear_Perfil();
  document.querySelector("#txtCedulaBuscar").value = "";
  sistema.cerrar_Sesion();
  viajar_A_Iniciar_Sesion();
}
document.querySelector("#btnLogout").addEventListener("click", logout);

//esta funcion regresa a la pagina de inicio
function volver_Al_Inicio() {
  ocultarNavegacion();
  ocultarAux();
  ocultarSecciones();
  limpiar_Iniciar_Sesion();
  limpiar_Inputs_Crear_Perfil();
  limpiar_Campos_Censo();
  document.querySelector("#inicio").style.display = "block";
}
document
  .querySelector("#btnVolver")
  .addEventListener("click", volver_Al_Inicio);

//esta funcion borra todos los campos de textos y los selects del censo
function limpiar_Campos_Censo() {
  let inputsCensos = document.querySelectorAll(".inputCenso");
  let selectCenso = document.querySelectorAll(".selectCenso");

  for (let i = 0; i < inputsCensos.length; i++) {
    inputsCensos[i].value = "";
  }

  for (let i = 0; i < selectCenso.length; i++) {
    selectCenso[i].value = "-1";
  }
}

//esta funcion borra todos los campos de textos del iniciar sesion
function limpiar_Iniciar_Sesion() {
  let inputsInicioSesion = document.querySelectorAll(".inputInicioSesion");

  for (let i = 0; i < inputsInicioSesion.length; i++) {
    inputsInicioSesion[i].value = "";
  }
}

//esta funcion borra todos los campos del crear perfil
function limpiar_Inputs_Crear_Perfil() {
  let inputsCrearPerfil = document.querySelectorAll(".inputRegistrar");

  for (let i = 0; i < inputsCrearPerfil.length; i++) {
    inputsCrearPerfil[i].value = "";
  }
}

//-----------------------------------------------------------------------------------------------------------------------
//funciones de entrada al sistema

//funciones de iniciar sesion (PERFIL CENSISTA)
function iniciar_Sesion() {
  let nombreUsuarioInicioSesion = document.querySelector(
    "#txtNombreDeUsuarioDeInicioSesion"
  ).value;
  let contrasenhaInicioSesion = document.querySelector(
    "#txtContraseñaDeInicioSesion"
  ).value;

  //llamo a la funcion que me chequea que el usuario y pass sean correctos
  let resultadoInicioSesion = sistema.chequearInicioSesion(
    nombreUsuarioInicioSesion,
    contrasenhaInicioSesion
  );

  if (resultadoInicioSesion === USUARIO_OK) {
    iniciarSesionExitoso();
  } else if (resultadoInicioSesion === USUARIO_NO_ENCONTRADO) {
    document.querySelector("#pErrorIniciarSesion").innerHTML =
      " * Usuario no existe";
  } else {
    document.querySelector("#pErrorIniciarSesion").innerHTML =
      " * Contraseña incorrecta";
  }
}
document
  .querySelector("#btnIniciarSesion")
  .addEventListener("click", iniciar_Sesion);

//esta funcion se ejecuta si mi login fue exitoso
function iniciarSesionExitoso() {
  limpiar_Iniciar_Sesion();
  ocultarSecciones();
  mostrarNavegacion();
  mostrarAux();

  //muestro un label con el nombre del usuario logueado
  document.querySelector("#MenuLogMenuPrincipal").innerHTML = `Bienvenido 
  ${sistema.obtenerCensistaActual().nombreDeUsuario}`;

  document.querySelector("#btnVolver").style.display = "none";
  document.querySelector("#btnLogout").style.display = "block";
  document.querySelector("#menuPrincipal").style.display = "block";
}

//esta funcion es para registrar personas en el sistema (PERFIL CENSISTA)
function crear_Perfil() {
  let nombreRegistro = document.querySelector("#txtNombreRegistrarse").value;
  let nombreUsuarioRegistro = document.querySelector(
    "#txtNombreDeUsuarioDeRegistrarse"
  ).value;
  let contrasenhaRegistro = document.querySelector(
    "#txtContraseñaRegistrarse"
  ).value;

  chequear_Campos_Vacios_Del_Registrar();
  chequear_contrasenha_Registro(
    nombreRegistro,
    nombreUsuarioRegistro,
    contrasenhaRegistro
  );
}
document
  .querySelector("#btnCrearUsario")
  .addEventListener("click", crear_Perfil);

// esta funcion toma datos de la encuesta del censo (PERFIL INVITADO / CENSISTA)
function tomar_Datos_Persona_De_La_Encuesta() {
  document.querySelector("#pErrorVaciosSelectCenso").value = "";

  let nombre = document.querySelector("#txtNombreCenso").value;
  let apellido = document.querySelector("#txtApellidoCenso").value;
  let edad = Number(document.querySelector("#txtEdadCenso").value);
  let cedula = document.querySelector("#txtCICenso").value;
  let departamento = document.querySelector(
    "#txtSelectDepartamentoPersonaCenso"
  ).value;
  let ocupacion = document.querySelector("#txtOcupacionPersonaCenso").value;

  mostrar_Mensaje_De_Error_Censo(
    nombre,
    apellido,
    edad,
    cedula,
    departamento,
    ocupacion
  );
}
document
  .querySelector("#btnIngresarCenso")
  .addEventListener("click", tomar_Datos_Persona_De_La_Encuesta);

//-----------------------------------------------------------------------------------------------------------------------
//funciones de botones de navegacion

//agrega evento clik a los botones
function iniciarBotonesDeNavegacion() {
  let botonesDeNavegacion = document.querySelectorAll(".btnNavegacion");

  for (let i = 0; i < botonesDeNavegacion.length; i++) {
    botonesDeNavegacion[i].addEventListener("click", navegador);
  }
}

//oculta los botones de navegacion
function ocultarNavegacion() {
  document.querySelector("#navPrincipal").style.display = "none";
}

//muestra los botones de navegacion
function mostrarNavegacion() {
  document.querySelector("#navPrincipal").style.display = "block";
}

//ocultar el aux (perfil logeado y logout)
function ocultarAux() {
  document.querySelector("#aux").style.display = "none";
}

//muestro el aux (perfil logeado y logout)
function mostrarAux() {
  document.querySelector("#aux").style.display = "block";
}

//oculto todas las secciones (crear perfil, iniciar sesion, encuesta... etc)
function ocultarSecciones() {
  let secciones = document.querySelectorAll(".seccion");
  for (let i = 0; i < secciones.length; i++) {
    secciones[i].style.display = "none";
  }
}

//muestro todas las secciones (crear perfil, iniciar sesion, encuesta... etc)
function mostrarSecciones() {
  let secciones = document.querySelectorAll(".seccion");
  for (let i = 0; i < secciones.length; i++) {
    secciones[i].style.display = "block";
  }
}

//muestro unicamente el boton de volver al inicio
function mostrarBotonVolver() {
  ocultarNavegacion();
  ocultarAux();
  document.querySelector("#btnVolver").style.display = "block";
}

//esta funcion me muestra solo el menu de la navegacion
function mostrarBotonMenu() {
  mostrarNavegacion();
  ocultarAux();
}

//esta funcion me muestra el boton volver 2 que esta en el aux, me va a ayudar a volver de la seccion del senso
function mostrarBotonVolver2() {
  ocultarNavegacion();
  ocultarAux();
  document.querySelector("#btnVolver2").style.display = "block";
}

function mostrarDivCensistaDelEncuestaCenso() {
  document.querySelector("#DivSoloCensista").style.display = "block";
}

function ocultarDivCensistaDelEncuestaCenso() {
  document.querySelector("#DivSoloCensista").style.display = "none";
}

//-----------------------------------------------------------------------------------------------------------------------
//funciones de validaciones

//chequeo que mi contraseña contenga mis politicas, y que no se creen
//nombres de usuarios repetidos
function chequear_contrasenha_Registro(
  nombreRegistro,
  nombreUsuarioRegistro,
  contrasenhaRegistro
) {
  document.querySelector("#pErrorRegistrarse").innerHTML = "";
  document.querySelector("#pResultado").innerHTML = "";

  let pass = contrasenhaRegistro;

  //llamo la funcion que me chequea que la passa ingresada tenga los que si pide
  //para que sea valida
  let passwordValido = chequeo_Password(pass);
  //chequeo que los campos de registrar no esten vacios, todos son obligatorios
  let inputsVacios = chequear_Campos_Vacios_Del_Registrar();

  //aca llamo la funcion la cual me verifica no se cree un mismo nombre de usuario al ya existente en el sistema
  let repetido = sistema.verificar_Nombre_De_Usuario_Repetido(
    nombreUsuarioRegistro
  );

  if (passwordValido) {
    document.querySelector("#pResultado").innerHTML = "";
    document.querySelector("#pErrorVaciosRegistrar").innerHTML = "";
  } else {
    document.querySelector("#pResultado").innerHTML = " * Contraseña invalida";
    document.querySelector("#pErrorVaciosRegistrar").innerHTML = "";
  }

  if (inputsVacios) {
    document.querySelector("#pErrorVaciosRegistrar").innerHTML =
      " Todos los campos son obligatorios";
  }

  if (!inputsVacios && passwordValido && !repetido) {
    document.querySelector("#pErrorVaciosRegistrar").innerHTML =
      " Perfil creado con exito";
    //llamo la funcion del sistema que me agrega un censista
    sistema.agregar_Censista(
      nombreRegistro,
      nombreUsuarioRegistro,
      contrasenhaRegistro
    );
    limpiar_Inputs_Crear_Perfil();
  }

  if (repetido) {
    document.querySelector("#pErrorVaciosRegistrar").innerHTML =
      "Nombre de Usuario ya existente";
  }
}

//esta funcion valida que la contraseña en el registrar perfil sea valida
function mostrarErrores(
  flagMinusculas,
  flagMayuscula,
  flagNumeros,
  flagLargo,
  flagVacio
) {
  //mensajes de error
  if (!flagMinusculas) {
    agregarMensajeDeError(" * Falta al menos un caracter minuscula <br>");
  }
  if (!flagMayuscula) {
    agregarMensajeDeError(" * Falta al menos un caracter mayuscula <br>");
  }
  if (!flagNumeros) {
    agregarMensajeDeError(" * Falta al menos un numero <br>");
  }
  if (!flagLargo) {
    agregarMensajeDeError(` * El largo debe ser de minimo ${PasswordMin} <br>`);
  }
  if (!flagVacio) {
    agregarMensajeDeError(`* El password no puede estar vacio`);
  }
}

//esta funcion me agrega el mensaje de error segun los errores que tenga mi pass
function agregarMensajeDeError(mensaje) {
  document.querySelector("#pErrorRegistrarse").innerHTML += mensaje;
}

//esta funcion es la encargada de chequearme cada politica que quiera controlar de la contraseña
function chequeo_Password(pass) {
  //me pongo mis banderas a buscar en falso
  let flagMinusculas = false;
  let flagMayusculas = false;
  let flagNumeros = false;
  let flagLargo = false;
  let flagEsVacio = false;

  //compruebo que la contraseña no tena espacios, no es necesario pero era facil corroborar y lo hice
  if (pass.trim() !== "") {
    flagEsVacio = true;
  }

  //compruebo que el largo es el permitido
  if (pass.length >= PasswordMin) {
    flagLargo = true;
  }

  //compruebo en cada posicion que coincida con minusculas, mayusculas y numeross
  for (let i = 0; i < pass.length; i++) {
    //compruebo minusculas
    if (pass.charCodeAt(i) >= 97 && pass.charCodeAt(i) <= 122) {
      flagMinusculas = true;
    }
    //comprebo maysuculas
    else if (pass.charCodeAt(i) >= 65 && pass.charCodeAt(i) <= 90) {
      flagMayusculas = true;
    }
    //Comprobar numeros
    else if (pass.charCodeAt(i) >= 48 && pass.charCodeAt(i) <= 57) {
      flagNumeros = true;
    }
  }

  mostrarErrores(
    flagMinusculas,
    flagMayusculas,
    flagNumeros,
    flagLargo,
    flagEsVacio
  );
  //retorno los resultados
  return (
    flagMinusculas && flagMayusculas && flagNumeros && flagLargo && flagEsVacio
  );
}

//esta funcion chequea que la cedula sea valida y la edad tambien sea valida
function chequear_Cedula() {}

//esta funcion me valida que los campos de la seccion crear perfil
function chequear_Campos_Vacios_Del_Registrar() {
  let inputsCrearPerfil = document.querySelectorAll(".inputRegistrar");
  let vacios = false;

  //chequea que no estén vacíos
  for (let i = 0; i < inputsCrearPerfil.length; i++) {
    if (inputsCrearPerfil[i].value === "") {
      vacios = true;
    }
  }
  return vacios;
}

//esta funcion me valida que los campos del inciar sesion no esten vacios
function chequear_Campos_Vacios_Del_Iniciar_sesion() {
  let inputsIniciarSesion = document.querySelectorAll(".inputInicioSesion");

  //chequea que no estén vacíos
  for (let i = 0; i < inputsIniciarSesion.length; i++) {
    if (inputsIniciarSesion[i].value === "") {
      document.querySelector("#pErrorVaciosIniciarSesion").innerHTML =
        " * todos los campos son obligatorios";
      return;
    }
  }
}

//esta funcion me valida que los campos del censo no esten vacios
function chequear_Campos_Vacios_Del_Censo() {
  let inputsVacios = false;
  let inputsCenso = document.querySelectorAll(".inputCenso");

  //chequea que no estén vacíos los imputs
  for (let i = 0; i < inputsCenso.length; i++) {
    if (inputsCenso[i].value === "") {
      inputsVacios = true;
    }
  }
  return inputsVacios;
}

function Chequear_Selects_Vacios_censo() {
  let selectCensos = document.querySelectorAll(".selectCenso");
  let SelectsVacios = false;

  //chequea que los selects no esten en la opcion predeterminada
  for (let i = 0; i < selectCensos.length; i++) {
    if (selectCensos[i].value === "-1") {
      SelectsVacios = true;
    }
  }
  return SelectsVacios;
}

function mostrar_Mensaje_De_Error_Censo(
  nombre,
  apellido,
  edad,
  cedula,
  departamento,
  ocupacion
) {
  let inputsVacios = chequear_Campos_Vacios_Del_Censo();
  let selectVacios = Chequear_Selects_Vacios_censo();

  //llamo a la funcion que me chequea que la edad ingresada
  //no sea menor a 0 ni mayor a 130
  let esValida = Chequear_Edad_Valida(edad);

  if (inputsVacios) {
    document.querySelector("#pCensoValido").innerHTML = "";
    document.querySelector("#pErrorVacioCenso").innerHTML =
      " * todos los campos son obligatorios";
  } else {
    document.querySelector("#pErrorVacioCenso").innerHTML = "";
  }

  if (selectVacios) {
    document.querySelector("#pCensoValido").innerHTML = "";
    document.querySelector("#pErrorVaciosSelectCenso").innerHTML =
      "* seleccione departamento de residencia y ocupacion";
  } else {
    document.querySelector("#pErrorVaciosSelectCenso").innerHTML = "";
  }

  if (!inputsVacios && !selectVacios && esValida === true) {
    document.querySelector("#pCensoValido").innerHTML = "";
    document.querySelector("#pCensoValido").innerHTML =
      " * Muchas gracias por su censo";
    //llamo la funcion del sistema que me agrega una persona u o censo
    sistema.agregar_Persona(
      nombre,
      apellido,
      edad,
      cedula,
      departamento,
      ocupacion,
      censado
    );
    limpiar_Campos_Censo();
  }

  if (esValida === false) {
    document.querySelector("#pCensoValido").innerHTML = "";
    document.querySelector("#pErrorEdad").innerHTML =
      "* Edad debe ser entre 0 y 130";
  }

  let censado = true;
  let censista = sistema.obtenerCensistaActual();

  if (censista === null) {
    censado = false;
  }
}

function Chequear_Edad_Valida(edad) {
  let valida = true;

  if (edad < 0 || edad > 130) {
    valida = false;
  }
  return valida;
}
