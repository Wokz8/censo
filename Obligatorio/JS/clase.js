let id = 1;
class Censista {
  constructor(nombreDeUsuario, nombre, contrasenha) {
    this.nombreDeUsuario = nombreDeUsuario;
    this.nombre = nombre;
    this.contrasenha = contrasenha;
    this.id = id;
    id++;
  }
}

class Persona {
  //lo que recive por parametro del html
  constructor(
    nombre,
    apellido,
    edad,
    cedula,
    departamento,
    ocupacion,
    censado
  ) {
    //lo que guarda en el paramtros segun va reciviendo por parametro del html
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
    this.cedula = cedula;
    this.departamento = departamento;
    this.ocupacion = ocupacion;
    this.censado = censado;
  }
}
