const boton = document.querySelector('#boton');
const body = document.querySelector('body');

const cambiarColor = () => {
    const colorAleatorio = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    body.style.backgroundColor = colorAleatorio;
    console.log(`Nuevo color: ${colorAleatorio}`);
    document.getElementById('color').innerText = `Color actual: ${colorAleatorio}`;
};

// Ejecutar la función
cambiarColor();


// Agregar evento al botón
boton.addEventListener('click', cambiarColor);