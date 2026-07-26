// ------------------- VARIABLES -------------------
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const lineasDiv = document.getElementById('lineas-palabra');
const letrasUsadasDiv = document.getElementById('letras-usadas');
const tecladoDiv = document.getElementById('teclado');
const inputPalabra = document.getElementById('adivinar-palabra');
const btnVerificar = document.getElementById('verificar');

let palabras = ["refrigerador","supermercado","universidad","biblioteca","laboratorio","investigacion","construccion","programacion","comunicacion","tecnologia","democracia","constitucion","organizacion","administracion","transformacion","multiplicacion","electrodomestico","extraordinario","responsabilidad","establecimientos"];
let palabra = palabras[Math.floor(Math.random()*palabras.length)].toUpperCase();

let intentos = 0;
let maxIntentos = 7;
let letrasCorrectas = [];
let letrasUsadas = [];

// ------------------- FUNCIONES -------------------
function actualizarContador() {
    document.getElementById('contador-intentos').textContent = `Intentos: ${intentos} / ${maxIntentos}`;
}

function dibujarAhorcado() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.strokeStyle = "#000";
    ctx.lineWidth = 3;

    // Base de la horca
    ctx.beginPath();
    ctx.moveTo(50,350); ctx.lineTo(150,350);
    ctx.moveTo(100,350); ctx.lineTo(100,50);
    ctx.lineTo(250,50); ctx.lineTo(250,80);
    ctx.stroke();

    // INTENTO 1: Cabeza redonda
    if(intentos >= 1){
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(250,100,20,0,Math.PI*2);
        ctx.stroke();
    }

    // INTENTO 2: Cuerpo verde claro
    if(intentos >= 2){
        ctx.strokeStyle = "#90EE90"; // verde claro
        ctx.lineWidth = 6; // mismo grosor que las piernas
        ctx.beginPath();
        ctx.moveTo(250,120); 
        ctx.lineTo(250,200);
        ctx.stroke();
    }

    // INTENTO 3: Brazo izquierdo verde claro
    if(intentos >= 3){
        ctx.strokeStyle = "#90EE90"; // verde claro
        ctx.lineWidth = 6; // mismo grosor que las piernas
        ctx.beginPath();
        ctx.moveTo(250,140); 
        ctx.lineTo(220,170);
        ctx.stroke();
    }

    // INTENTO 4: Brazo derecho verde claro
    if(intentos >= 4){
        ctx.strokeStyle = "#90EE90"; // verde claro
        ctx.lineWidth = 6; // mismo grosor que las piernas
        ctx.beginPath();
        ctx.moveTo(250,140); 
        ctx.lineTo(280,170);
        ctx.stroke();
    }

    // INTENTO 5: Pierna izquierda café
    if(intentos >= 5){
        ctx.strokeStyle = "#8B4513"; // color café
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(250,200); 
        ctx.lineTo(220,250);
        ctx.stroke();
    }

    // INTENTO 6: Pierna derecha café
    if(intentos >= 6){
        ctx.strokeStyle = "#8B4513"; // color café
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(250,200); 
        ctx.lineTo(280,250);
        ctx.stroke();
    }

    // INTENTO 7: Ojos Pac-Man y boca triste
    if(intentos >= 7){
        ctx.lineWidth = 2;
        
        // Ojo izquierdo tipo Pac-Man
        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(242,95,4,0.2*Math.PI,1.8*Math.PI);
        ctx.lineTo(242,95);
        ctx.fill();

        // Ojo derecho tipo Pac-Man
        ctx.beginPath();
        ctx.arc(258,95,4,0.2*Math.PI,1.8*Math.PI);
        ctx.lineTo(258,95);
        ctx.fill();
        
        // Boca triste (arco hacia abajo)
        ctx.strokeStyle = "black";
        ctx.beginPath();
        ctx.arc(250,108,6,0,Math.PI);
        ctx.stroke();
    }
}

function dibujarLineas() {
    lineasDiv.innerHTML = '';
    for(let i=0;i<palabra.length;i++){
        if(letrasCorrectas.includes(palabra[i])) lineasDiv.innerHTML += palabra[i]+" ";
        else lineasDiv.innerHTML += "_ ";
    }
}

function dibujarTeclado() {
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    letras.split("").forEach(letra=>{
        const btn = document.createElement("button");
        btn.textContent = letra;
        btn.addEventListener("click",()=>presionarLetra(letra));
        tecladoDiv.appendChild(btn);
    });
}

function presionarLetra(letra){
    if(letrasUsadas.includes(letra) || intentos>=maxIntentos) return;
    letrasUsadas.push(letra);
    letrasUsadasDiv.textContent = "Letras usadas: " + letrasUsadas.join(", ");

    // Letra usada transparente
    tecladoDiv.querySelectorAll("button").forEach(btn=>{
        if(btn.textContent===letra) btn.classList.add('usada');
    });

    if(palabra.includes(letra)){
        for(let i=0;i<palabra.length;i++){
            if(palabra[i]===letra) letrasCorrectas.push(letra);
        }
    } else intentos++;

    dibujarAhorcado();
    dibujarLineas();
    actualizarContador();
    revisarEstado();
}

function bloquearTeclado(){
    tecladoDiv.querySelectorAll("button").forEach(b=>b.disabled=true);
}

function mostrarModal(mensaje, esGanador = false){
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-content');
    
    // Limpiar contenido previo
    modalContent.innerHTML = '';
    
    // Crear y agregar el mensaje
    const mensajeFinal = document.createElement('div');
    mensajeFinal.id = 'mensaje-final';
    mensajeFinal.textContent = mensaje;
    modalContent.appendChild(mensajeFinal);
    
    // Crear y agregar el contenedor del gif
    const gifContainer = document.createElement('div');
    gifContainer.id = 'gif-container';
    
    const gifFinal = document.createElement('img');
    gifFinal.id = 'gif-final';
    gifFinal.alt = 'gif final';
    
    // Cambiar el gif según si ganó o perdió
    if(esGanador) {
        gifFinal.src = 'image/ganastes3.gif'; // Gif para cuando gane
    } else {
        gifFinal.src = 'image/perdistes3.gif'; // Gif para cuando pierda
    }
    
    gifContainer.appendChild(gifFinal);
    modalContent.appendChild(gifContainer);
    
    // Crear y agregar el botón
    const botonInicio = document.createElement('button');
    botonInicio.id = 'volver-inicio';
    botonInicio.textContent = 'Ir al inicio';
    botonInicio.addEventListener('click', () => {
        window.location.href = 'index.html'; // Cambia por tu ruta correcta
    });
    modalContent.appendChild(botonInicio);
    
    modal.style.display = 'flex';
}

function revisarEstado(){
    if(palabra.split("").every(l=>letrasCorrectas.includes(l))){
        mostrarModal(`¡Ganaste en ${intentos} intentos!`, true);
        bloquearTeclado();
    } else if(intentos>=maxIntentos){
        mostrarModal(`Perdiste. La palabra era: ${palabra}`, false);
        bloquearTeclado();
    }
}

btnVerificar.addEventListener("click",()=>{
    let adivinada = inputPalabra.value.toUpperCase();
    if(adivinada===palabra){
        mostrarModal(`¡Ganaste en ${intentos} intentos!`, true);
    } else {
        intentos = maxIntentos;
        dibujarAhorcado();
        mostrarModal(`Perdiste. La palabra era: ${palabra}`, false);
    }
    bloquearTeclado();
    dibujarLineas();
});

// ------------------- INICIALIZACION -------------------
dibujarAhorcado();
dibujarLineas();
dibujarTeclado();
actualizarContador();