let navbar = document.querySelector('nav');
document.querySelector('.hamburger').onclick = () =>{
    navbar.classList.toggle('active');
}
//Formulartio de inscripcion
let formulario = document.getElementById('mi_formulario');
let correo = document.getElementById('correo');
let aviso = document.getElementById('aviso_enviado');
//evita que la pagina se vaya a recargar
formulario.onsubmit = (evento) => {
    evento.prevenDefault();
    //revisa si en la parte del correo en el formulario tiene el @ y el punto
    if (!correo.value.includes('@') || !correo.value.includes('.')) {
        alert('Por favor ingresar un correo valido');
        return;
    }
}
let formulario = document.querySelector('.formulario_inscripcion');
let boton = document.querySelector('.cta-naranja-form');
boton.onclick = (evento) => {
    evento.prevenDefault();
    alert('!Formulario enviado correctamente');
    formulario.reset();
}