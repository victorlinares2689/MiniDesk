const formulario = document.querySelector("#form-ticket");
formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    const titulo = document.querySelector("#titulo").value;
    const descripcion = document.querySelector("#descripcion").value;
    const usuario = document.querySelector("#usuario").value;
    const categoria =document.querySelector("#categoria").value;
    const prioridad = document.querySelector("#prioridad").value;
    const ticket ={
        id: Date.now(),
        titulo: titulo,
        descripcion: descripcion,
        usuario: usuario,
        categoria: categoria,
        prioridad: prioridad,
        estado: "Abierto",
        fechaCreacion: new Date().toLocaleDateString("es-ES")
    };
    const elemento = document.createElement("li");
    elemento.textContent = ticket.titulo + " - " + ticket.estado + " - " + ticket.fechaCreacion;
    document.querySelector("#lista-tickets").appendChild(elemento);
    document.querySelector("#mensaje-vacio").hidden = true;
    formulario.reset();
});