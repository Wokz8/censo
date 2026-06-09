const USUARIO_NO_ENCONTRADO = 0;
const USUARIO_OK = 1;
const USUARIO_PASS_NO_COINCIDE = -1;

class Sistema {
  constructor() {
    this.censistas = [];
    this.personas = [];
    this.censistaActual = null;
    this.departamentos = [
      "Artigas",
      "Canelones",
      "Cerro Largo",
      "Colonia",
      "Durazno",
      "Flores",
      "Florida",
      "Lavalleja",
      "Maldonado",
      "Montevideo",
      "Paysandú",
      "Río Negro",
      "Rivera",
      "Rocha",
      "Salto",
      "San José",
      "Soriano",
      "Tacuarembó",
      "Treinta y Tres",
    ];
    this.ocupaciones = [
      "dependiente",
      "independiente",
      "estudiante",
      "no trabaja",
    ];
  }

  //esta funcion agrega un nuveo censista al sistema
  agregar_Censista(nombreDeUsuario, nombre, contrasenha) {
    let censista = new Censista(nombreDeUsuario, nombre, contrasenha);
    this.censistas.push(censista);
  }

  //esat funcion agrega un nuevo censo al sistema
  agregar_Persona(
    nombre,
    apellido,
    edad,
    cedula,
    departamento,
    ocupacion,
    censado
  ) {
    let persona = new Persona(
      nombre,
      apellido,
      edad,
      cedula,
      departamento,
      ocupacion,
      censado
    );

    this.personas.push(persona);
  }

  //cuando el incio es exitoso, carga en usuario actual el usuario logueado
  iniciar_Sesion(nombreUsuarioInicioSesion) {
    this.censistaActual = nombreUsuarioInicioSesion;
  }

  //cierra la sesion y el censista actual vuelve a ninguno
  cerrar_Sesion() {
    this.censistaActual = null;
  }

  //esta funcion me recorre el arrai de personas en busca de la cedula mandada,
  //y devuelve la persona encontrada para esa cedula
  obtenerPersonaPorCedula(cedulaCenso) {
    let encontrado = null;
    let i = 0;

    while (i < this.personas.length && encontrado === null) {
      if (this.personas[i].cedula === cedulaCenso) {
        encontrado = this.personas[i];
      }
      i++;
    }
    return encontrado;
  }

  //me devuelve un censista al azar de todos los registrados en el sistema
  obtenerCensistaAlAzar() {
    let censista = this.censistas;
    let censistaAlAzar = Math.floor(Math.random() * censista.length);

    return censista[censistaAlAzar];
  }

  //devuelve el usuario Actual logeado
  obtenerCensistaActual() {
    return this.censistaActual;
  }

  //esta funcion me chequea si el censista existe
  obtener_Censista(nombreUsuarioInicioSesion) {
    //el resultado es null, en caso que se encuetre el usuario que
    //estoy buscando se va a cambiar por el censista que contiene ese usuario
    let resultado = null;
    let i = 0;

    //recorro el array de censistas en busca del usuario mandado por parametro
    while (i < this.censistas.length && resultado === null) {
      //si lo encuetra que cambie resultado a el censista con el nombre de usuario
      if (this.censistas[i].nombreDeUsuario === nombreUsuarioInicioSesion) {
        resultado = this.censistas[i];
      }
      i++;
    }
    return resultado;
  }

  //chequea el nombre de usuario y contraseña de que sean iguales
  chequearInicioSesion(nombreUsuarioInicioSesion, contrasenhaInicioSesion) {
    let censista = this.obtener_Censista(nombreUsuarioInicioSesion);

    if (censista === null) {
      return USUARIO_NO_ENCONTRADO;
    } else if (censista.contrasenha === contrasenhaInicioSesion) {
      //Esto carga el censista actual
      this.iniciar_Sesion(censista);
      return USUARIO_OK;
    } else {
      return USUARIO_PASS_NO_COINCIDE;
    }
  }

  //esta funcion me chequea que el nombre de usuario puesto en el crear
  //no sea igual a alguno ya establecido en el sistema
  verificar_Nombre_De_Usuario_Repetido(nombreUsuarioRegistro) {
    //me pongo mi bandera a bucar
    let yaExiste = false;
    let i = 0;

    //recorro los censistas creados comparando los nombres de usarios para ver si ya existe
    while (i < this.censistas.length && yaExiste === false) {
      if (this.censistas[i].nombreDeUsuario === nombreUsuarioRegistro) {
        yaExiste = true;
      }
      i++;
    }
    return yaExiste;
  }

  //esta funcion me carga dinamicamente los selects de la encuesta censo,
  //especificamente la de departamentos
  cargarSelectDepartamentos() {
    let departamento = ' <option value="-1">Seleccione una opción</option>';

    for (let i = 0; i < sistema.departamentos.length; i++) {
      departamento += ` <option value="${sistema.departamentos[i]}">${sistema.departamentos[i]}</option>`;
    }
    document.querySelector("#txtSelectDepartamentoPersonaCenso").innerHTML +=
      departamento;
  }

  //esta funcion me carga dinamicamente los selects de la encuesta censo,
  //especificamente la de ocupacion
  cargarSelectOcupaciones() {
    let ocupacion = ' <option value="-1">Seleccione una opción</option>';

    for (let i = 0; i < sistema.ocupaciones.length; i++) {
      ocupacion += ` <option value="${sistema.ocupaciones[i]}">${sistema.ocupaciones[i]}</option>`;
    }
    document.querySelector("#txtOcupacionPersonaCenso").innerHTML += ocupacion;
  }

  iniciarDatosPrueba() {
    let censista1 = new Censista("raul2", "raul", "Patitofeo2");
    let censista2 = new Censista("martinez3", "martin", "contraseña1");
    let censista3 = new Censista("elrique", "enzo", "Enzo123");

    sistema.censistas = [censista1, censista2, censista3];

    let persona1 = new Persona(
      "raul",
      "lopez",
      "27",
      "1234567-8",
      "Montevideo",
      "Independiente"
    );
    let persona2 = new Persona(
      "Martín",
      "Pereira",
      "41",
      "9876543-2",
      "Canelones",
      "Dependiente"
    );
    let persona3 = new Persona(
      "Valentina",
      "Márquez",
      "19",
      "5678901-2",
      "Artigas",
      "Estudiante"
    );
    let persona4 = new Persona(
      "Alejandro",
      "Santos",
      "55",
      "2468135-9",
      "Rocha",
      "No trabaja"
    );
    let persona5 = new Persona(
      "Camila",
      "Fernández",
      "32",
      "6543210-1",
      "Salto",
      "Independiente"
    );
    let persona6 = new Persona(
      "Nicolás",
      "Rodríguez",
      "38",
      "1357924-6",
      "Soriano",
      "Dependiente"
    );
    let persona7 = new Persona(
      "Lucía",
      "Silva",
      "25",
      "8642095-3",
      "Colonia",
      "Estudiante"
    );
    let persona8 = new Persona(
      "Federico",
      "Gómez",
      "48",
      "5287419-7",
      "Paysandú",
      "No trabaja"
    );
    let persona9 = new Persona(
      "Agustina",
      "Pereyra",
      "31",
      "9783462-1",
      "Río Negro",
      "Independiente"
    );
    let persona10 = new Persona(
      "Ignacio",
      "González",
      "22",
      "4168932-8",
      "Tacuarembó",
      "Estudiante"
    );
    let persona11 = new Persona(
      "María",
      "Méndez",
      "39",
      "2436891-4",
      "Durazno",
      "Dependiente"
    );
    let persona12 = new Persona(
      "Sebastián",
      "Moreira",
      "57",
      "8609231-5",
      "San José",
      "No trabaja"
    );
    let persona13 = new Persona(
      "Ana",
      "Herrera",
      "29",
      "9725148-3",
      "Maldonado",
      "Independiente"
    );
    let persona14 = new Persona(
      "Carlos",
      "Pereira",
      "43",
      "7415829-6",
      "Cerro Largo",
      "Dependiente"
    );
    let persona15 = new Persona(
      "Laura",
      "Fernández",
      "36",
      "5081962-9",
      "Florida",
      "Estudiante"
    );
    let persona16 = new Persona(
      "Manuel",
      "Castro",
      "28",
      "3826591-4",
      "Rivera",
      "No trabaja"
    );
    let persona17 = new Persona(
      "Gabriela",
      "Sánchez",
      "33",
      "9576248-2",
      "Treinta y Tres",
      "Independiente"
    );
    let persona18 = new Persona(
      "Matías",
      "Méndez",
      "47",
      "6415278-3",
      "Lavalleja",
      "No trabaja"
    );
    let persona19 = new Persona(
      "Natalia",
      "Acosta",
      "26",
      "2358976-1",
      "Flores",
      "Estudiante"
    );
    let persona20 = new Persona(
      "Andrés",
      "Pereira",
      "42",
      "7194836-5",
      "Rocha",
      "Independiente"
    );
    let persona21 = new Persona(
      "Ana",
      "Rodríguez",
      "30",
      "5827369-4",
      "Montevideo",
      "Dependiente"
    );
    let persona22 = new Persona(
      "Sebastián",
      "Suárez",
      "21",
      "9264315-8",
      "Cerro Largo",
      "Estudiante"
    );
    let persona23 = new Persona(
      "Valeria",
      "Ferreira",
      "34",
      "3456789-0",
      "Canelones",
      "Independiente"
    );
    let persona24 = new Persona(
      "Luis",
      "Méndez",
      "56",
      "8912345-6",
      "Maldonado",
      "No trabaja"
    );
    let persona25 = new Persona(
      "Carolina",
      "Santos",
      "23",
      "6547893-2",
      "Paysandú",
      "Estudiante"
    );
    let persona26 = new Persona(
      "Diego",
      "Rodríguez",
      "40",
      "1234567-8",
      "Colonia",
      "Independiente"
    );
    let persona27 = new Persona(
      "Julieta",
      "Giménez",
      "37",
      "9087654-3",
      "San José",
      "Dependiente"
    );
    let persona28 = new Persona(
      "Gonzalo",
      "López",
      "24",
      "5432109-8",
      "Montevideo",
      "Estudiante"
    );
    let persona29 = new Persona(
      "Marina",
      "Fernández",
      "45",
      "1973826-5",
      "Canelones",
      "Independiente"
    );
    let persona30 = new Persona(
      "enzo",
      "maciel",
      "20",
      "53414210",
      "Montevideo",
      "No trabaja"
    );

    sistema.personas = [
      persona1,
      persona2,
      persona3,
      persona4,
      persona5,
      persona6,
      persona7,
      persona8,
      persona9,
      persona10,
      persona11,
      persona12,
      persona13,
      persona14,
      persona15,
      persona16,
      persona17,
      persona18,
      persona19,
      persona20,
      persona21,
      persona22,
      persona23,
      persona24,
      persona25,
      persona26,
      persona27,
      persona28,
      persona29,
      persona30,
    ];
  }
}
