let poderJugador;
let poderEnemigo;
let vidasJugador = 3;
let vidasEnemigo = 3;

const poderes = [
    "CURIOSIDAD", "ETERNO RETORNO", "INGENIO MECANICO", "FALSIFICACION",
    "ARTEFACTO MAGICO", "VENGANZA", "ENTRENAMIENTO", "UNIDAD", "PROTECCION"
];

const personajes = [
    "Coraline Jones", "Gato", "Wybie Lovat", "La Otra Madre", "El Otro Padre",
    "Los Fantasmas", "Bobinsky", "Las lesbianas", "Abuela"
];

const reglasCombate = {
    "CURIOSIDAD": ["FALSIFICACION", "ARTEFACTO MAGICO", "VENGANZA", "ENTRENAMIENTO"],
    "ETERNO RETORNO": ["ARTEFACTO MAGICO", "VENGANZA", "ENTRENAMIENTO", "UNIDAD"],
    "INGENIO MECANICO": ["VENGANZA", "ENTRENAMIENTO", "UNIDAD", "PROTECCION"],
    "FALSIFICACION": ["ENTRENAMIENTO", "UNIDAD", "PROTECCION", "CURIOSIDAD"],
    "ARTEFACTO MAGICO": ["UNIDAD", "PROTECCION", "CURIOSIDAD", "ETERNO RETORNO"],
    "VENGANZA": ["PROTECCION", "CURIOSIDAD", "ETERNO RETORNO", "INGENIO MECANICO"],
    "ENTRENAMIENTO": ["CURIOSIDAD", "ETERNO RETORNO", "INGENIO MECANICO", "FALSIFICACION"],
    "UNIDAD": ["ETERNO RETORNO", "INGENIO MECANICO", "FALSIFICACION", "ARTEFACTO MAGICO"],
    "PROTECCION": ["INGENIO MECANICO", "FALSIFICACION", "ARTEFACTO MAGICO", "VENGANZA"],
};

let personajeSeleccionadoCard = null;

document.addEventListener('DOMContentLoaded', iniciarJuego);

function iniciarJuego() {
    document.getElementById("REINICIAR").style.display = "none";
    document.getElementById("seleccionar-poder").style.display = "none";
    document.getElementById("mensajes").style.display = "none";

    document.body.classList.add('fondo-personajes');

    document.getElementById("boton-seleccionar").addEventListener("click", seleccionarPersonajeJugador);
    document.getElementById("boton-reiniciar").addEventListener("click", resetJuego);

    const cardsContainer = document.querySelector('.cards-container');
    cardsContainer.addEventListener('click', (event) => {
        let targetCard = event.target.closest('.card-of-pj');
        if (!targetCard) return;

        if (personajeSeleccionadoCard) {
            let oldClass = personajeSeleccionadoCard.classList[1];
            personajeSeleccionadoCard.classList.remove('selected-' + oldClass);
        }

        let newClass = targetCard.classList[1];
        targetCard.classList.add('selected-' + newClass);
        personajeSeleccionadoCard = targetCard;

        const radioInput = document.getElementById(targetCard.htmlFor);
        if (radioInput) {
            radioInput.checked = true;
        }
    });

    const botonesPoder = document.querySelectorAll('.powers-container button');
    botonesPoder.forEach((boton) => {
        const nombrePoder = boton.textContent.toUpperCase();
        boton.addEventListener("click", () => seleccionarPoder(nombrePoder));
    });
}

function seleccionarPersonajeJugador() {
    let inputSeleccionado = document.querySelector('input[name="personaje"]:checked');
    let spanPersonajeJugador = document.getElementById("personaje-jugador");

    if (inputSeleccionado) {
        let nombreDisplay = inputSeleccionado.id.replace(/_/g, ' ');

        if (nombreDisplay.toLowerCase().includes('gato')) {
            nombreDisplay = "Gato";
        }

        spanPersonajeJugador.innerHTML = nombreDisplay;

        document.getElementById("seleccionar-personaje").style.display = "none";
        document.getElementById("seleccionar-poder").style.display = "flex";
        document.getElementById("mensajes").style.display = "block";

        document.body.classList.remove('fondo-personajes');
        document.body.classList.add('fondo-poderes');

        seleccionarPersonajeEnemigo();
    } else {
        alert("Selecciona un personaje");
    }
}

function seleccionarPersonajeEnemigo() {
    let personajeAleatorio = aleatorio(0, personajes.length - 1);
    document.getElementById("personaje-enemigo").innerHTML = personajes[personajeAleatorio];
}

function seleccionarPoder(poder) {
    poderJugador = poder;
    poderAleatorioEnemigo();
}

function poderAleatorioEnemigo() {
    let poderAleatorio = aleatorio(0, poderes.length - 1);
    poderEnemigo = poderes[poderAleatorio];
    combate();
}

function reducirVida(tipoJugador) {
    let vidas = tipoJugador === 'jugador' ? vidasJugador : vidasEnemigo;
    vidas--;

    if (tipoJugador === 'jugador') {
        vidasJugador = vidas;
    } else {
        vidasEnemigo = vidas;
    }

    const idIconoAEliminar = `vida-${tipoJugador}-${vidas + 1}`;
    const iconoVida = document.getElementById(idIconoAEliminar);

    if (iconoVida) {
        iconoVida.style.transform = 'scale(0)';
        setTimeout(() => {
            iconoVida.style.display = 'none';
        }, 300);
    }
    revisarVidas();
}

function combate() {
    let resultado = "";

    if (poderJugador === poderEnemigo) {
        resultado = "¡EMPATE!";
    } else if (reglasCombate[poderJugador] && reglasCombate[poderJugador].includes(poderEnemigo)) {
        resultado = "¡Punto para ti!";
        reducirVida('enemigo');
    } else if (reglasCombate[poderEnemigo] && reglasCombate[poderEnemigo].includes(poderJugador)) {
        resultado = "¡Punto para el enemigo!";
        reducirVida('jugador');
    } else {
        resultado = "¡EMPATE!";
    }

    crearMensaje(resultado);
    crearMensajeDinamico(resultado);
}

function revisarVidas() {
    if (vidasJugador === 0) {
        crearMensajeFinal("¡PERDISTE! 🥺");
    } else if (vidasEnemigo === 0) {
        crearMensajeFinal("¡GANASTE! 🤠");
    }
}

function crearMensajeDinamico(resultadoDinamico) {
    const sectionBody = document.body;
    document.querySelectorAll('.mensaje-dinamico').forEach(msg => msg.remove());
    let nuevoMensaje = document.createElement('div');
    nuevoMensaje.innerHTML = resultadoDinamico;
    nuevoMensaje.classList.add('mensaje-dinamico');
    sectionBody.appendChild(nuevoMensaje);

    setTimeout(() => {
        if (nuevoMensaje) nuevoMensaje.remove();
    }, 2200);
}

function crearMensaje(resultado) {
    const personajeJugador = document.getElementById("personaje-jugador").innerHTML;
    const personajeEnemigo = document.getElementById("personaje-enemigo").innerHTML;
    let sectionMensajes = document.getElementById("mensajes");
    let parrafo = document.createElement("p");
    parrafo.innerHTML = `<span style="color: #FA8072;">${personajeJugador}</span> usó ${poderJugador}. <span style="color: #FA8072;">${personajeEnemigo}</span> usó ${poderEnemigo}. Resultado: ${resultado}`;
    sectionMensajes.appendChild(parrafo);
}

function crearMensajeFinal(resultadoFinal) {
    alert(resultadoFinal);
    crearMensajeDinamico(resultadoFinal);
    const botonesPoder = document.querySelectorAll('.powers-container button');
    botonesPoder.forEach(boton => boton.disabled = true);
    document.getElementById("REINICIAR").style.display = "block";
}

function resetJuego() {
    location.reload();
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}