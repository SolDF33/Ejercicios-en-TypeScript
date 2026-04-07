const boton = document.getElementById('btnSaludar') as HTMLButtonElement;
const input = document.getElementById('nombreInput') as HTMLInputElement;
const resultado = document.getElementById('resultado') as HTMLElement;

boton?.addEventListener('click', () => {
    if (input.value) {
        resultado.innerText = "Hola, " + input.value;
    }
});