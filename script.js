

const imagenesGaleria = document.querySelectorAll(".contenedor-galeria img");

const visor = document.getElementById("visor");

const imagenGrande = document.getElementById("imagen-grande");

const cerrarVisor = document.getElementById("cerrar-visor");

imagenesGaleria.forEach((imagen) => {

    imagen.addEventListener("click", () => {

        visor.classList.add("activo");

        imagenGrande.src = imagen.src;

    });

});

cerrarVisor.addEventListener("click", () => {

    visor.classList.remove("activo");

});

visor.addEventListener("click", (evento) => {

    if (evento.target === visor) {

        visor.classList.remove("activo");

    }

});
const enlacesMenu = document.querySelectorAll(".menu a");

const secciones = document.querySelectorAll("header[id], section[id]");
function actualizarMenu() {

    enlacesMenu.forEach((enlace) => {

        enlace.classList.remove("activo");

    });

    let seccionActual = "";

    secciones.forEach((seccion) => {

        const posicion = seccion.offsetTop - 150;

        if (window.scrollY >= posicion) {

            seccionActual = seccion.getAttribute("id");

        }

    });

    enlacesMenu.forEach((enlace) => {

        if (enlace.getAttribute("href") === "#" + seccionActual) {

            enlace.classList.add("activo");

        }

    });

}
window.addEventListener("scroll", actualizarMenu);

window.addEventListener("load", actualizarMenu);
const titulos = document.querySelectorAll(".titulo-aparecer");

const observadorTitulos = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("visible");

            observadorTitulos.unobserve(entrada.target);

        }

    });

}, {

    threshold: 0.2

});

titulos.forEach((titulo) => {

    observadorTitulos.observe(titulo);

});