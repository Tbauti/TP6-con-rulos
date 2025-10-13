class Tarea {
  constructor(titulo, caracteristica) {
    this.titulo = titulo;
    this.caracteristica = caracteristica;
    this.completada = false;
  }

  getTitulo() {
    return this.titulo;
  }

  getCaracteristica() {
    return this.caracteristica;
  }

  getEstado() {
    if (this.completada) {
      return "Completada";
    } else {
      return "Pendiente";
    }
  }
  

  cambiarEstado() {
    this.completada = !this.completada;
  }
}

var listaTareas = [];

function agregarTarea() {
  var titulo = document.getElementById("titulo").value;
  var caracteristica = document.getElementById("caracteristica").value;


  var nuevaTarea = new Tarea(titulo, caracteristica);
  listaTareas.push(nuevaTarea);

  listarTareas();

}

function listarTareas() {
  var contenedor = document.getElementById("lista");
  contenedor.innerHTML = "";

  for (var i = 0; i < listaTareas.length; i++) {
    var tarea = listaTareas[i];

    contenedor.innerHTML += `
      <div>
        ${tarea.getTitulo()}- ${tarea.getCaracteristica()} 
        | Estado: ${tarea.getEstado()}
        <button onclick="cambiarEstado(${i})">Cambiar Estado</button>
      </div><br>
    `;
  }
}

function cambiarEstado(indice) {
  listaTareas[indice].cambiarEstado();
  listarTareas();
}
