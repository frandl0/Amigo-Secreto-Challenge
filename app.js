// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let listaAmigos = document.getElementById('listaAmigos');
    let botonReiniciar = document.getElementById('botonReiniciar');
    botonReiniciar.classList.add('activo');
    
    if (amigoInput.value.trim() === '') {
        alert('Por favor, digita un nombre para comenzar.');
        return;
    }

    let nombre = amigoInput.value.trim();
    
    if (amigos.includes(nombre)) {
        alert('Este nombre ya ha sido agregado.');
        amigoInput.value = '';
        return;
    }

    amigos.push(nombre);
    
    let nuevoAmigo = document.createElement('li');
    nuevoAmigo.textContent = nombre;
    listaAmigos.appendChild(nuevoAmigo);

    amigoInput.value = '';
}

function sortearAmigo() {
    let resultadoDiv = document.getElementById('resultado');

    if (amigos.length === 0) {
        alert('Por favor, agrega nombres a la lista para poder iniciar.');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let nombreSorteado = amigos[indiceAleatorio];

    
    resultadoDiv.innerHTML = '';
    let resultadoItem = document.createElement('li');
    resultadoItem.innerHTML = `<span class="amigo-de">El amigo secreto sorteado es:</span> <span class="amigo-para">${nombreSorteado}</span>.`;
    resultadoDiv.appendChild(resultadoItem);
}

function reiniciar() {
   
    let botonReiniciar = document.getElementById('botonReiniciar');
    botonReiniciar.classList.remove('activo');
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
}