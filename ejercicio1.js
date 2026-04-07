"use strict";
const boton = document.getElementById('btnSaludar');
const input = document.getElementById('nombreInput');
const resultado = document.getElementById('resultado');
boton?.addEventListener('click', () => {
    if (input.value) {
        resultado.innerText = "Hola, " + input.value;
    }
});
