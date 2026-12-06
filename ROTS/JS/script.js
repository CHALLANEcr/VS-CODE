// menu hamburguesa
let navbar = document.querySelector('nav');
let hamburguesa = document.querySelector('.hamburger');

hamburguesa.onclick = () => {
    let abierto = navbar.classList.toggle('active');
    hamburguesa.setAttribute('aria-expanded', abierto);
};
// cierra el menú al tocar una opción si no en el celular queda tapando la pagina
navbar.querySelectorAll('a').forEach((enlace) => {
    enlace.onclick = () => {
        navbar.classList.remove('active');
        hamburguesa.setAttribute('aria-expanded', 'false');
    };
});
// formulario de inscripcion
let formulario = document.querySelector('.formulario_inscripcion');
let correo = formulario.querySelector('input[name="correo"]');

formulario.onsubmit = (evento) => {
    // evita que la pagina se recargue o salte al header
    evento.preventDefault();

    // revisa que el correo tenga @ y punto
    if (!correo.value.includes('@') || !correo.value.includes('.')) {
        alert('Por favor ingresar un correo válido');
        return;
    }

    alert('¡Formulario enviado correctamente!');
    formulario.reset();
};