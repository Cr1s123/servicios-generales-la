// Funcionalidades de Servicios Generales L&A

const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (botonMenu && menu) {
    botonMenu.addEventListener("click", () => {
        const menuAbierto = menu.classList.toggle("activo");
        botonMenu.setAttribute("aria-expanded", String(menuAbierto));
        botonMenu.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú");
        botonMenu.textContent = menuAbierto ? "×" : "☰";
    });

    menu.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("activo");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
            botonMenu.textContent = "☰";
        });
    });
}

const elementoAnio = document.getElementById("anio");
if (elementoAnio) elementoAnio.textContent = new Date().getFullYear();
