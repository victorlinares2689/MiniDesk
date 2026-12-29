// Leer los tickets guardados (o empezar con la lista vacía)
const tickets = JSON.parse(localStorage.getItem("tickets")) || [];
const formulario = document.querySelector("#form-ticket");

// Al pulsar "Crear ticket"
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    
    // Leer el formulario
    const titulo = document.querySelector("#titulo").value;
    const descripcion = document.querySelector("#descripcion").value;
    const usuario = document.querySelector("#usuario").value;
    const categoria =document.querySelector("#categoria").value;
    const prioridad = document.querySelector("#prioridad").value;
    
    // Crear la ficha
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

    // Guardarla, mostrarla y vaciar el formulario
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));
    pintarTicket(ticket);
    formulario.reset();
});

// Mostrar un ticket en la lista
function pintarTicket(ticket) {
    const elemento = document.createElement("li");
    elemento.textContent = ticket.titulo + " - " + ticket.estado + " - " + ticket.fechaCreacion;
    document.querySelector("#lista-tickets").appendChild(elemento);
    document.querySelector("#mensaje-vacio").hidden = true;
}

// Al abrir la página, mostrar todos los guardados
tickets.forEach(pintarTicket);