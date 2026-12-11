document.addEventListener("DOMContentLoaded", () => {
    const boton = document.getElementById("btn-hamburguesa");
    const menu = document.getElementById("nav-menu");

    if (boton && menu) {
        const enlaces = menu.querySelectorAll("a");

        // Abre o cierra el menú en móvil y actualiza el estado accesible
        boton.addEventListener("click", () => {
            const estaAbierto = menu.classList.toggle("abierto");
            boton.classList.toggle("abierto", estaAbierto);
            boton.setAttribute("aria-expanded", estaAbierto);
        });

        // Cierra el menú al elegir una sección
        enlaces.forEach((enlace) => {
            enlace.addEventListener("click", () => {
                menu.classList.remove("abierto");
                boton.classList.remove("abierto");
                boton.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Filtro sencillo de proyectos por categoría
    const botonesFiltro = document.querySelectorAll(".btn-filtro");
    const tarjetasProyecto = document.querySelectorAll(".tarjeta-proyecto");

    botonesFiltro.forEach((btn) => {
        btn.addEventListener("click", () => {
            const categoriaElegida = btn.getAttribute("data-categoria");

            botonesFiltro.forEach((b) => b.classList.remove("activo"));
            btn.classList.add("activo");

            tarjetasProyecto.forEach((tarjeta) => {
                const categoriaTarjeta = tarjeta.getAttribute("data-categoria");

                if (categoriaElegida === "todos" || categoriaTarjeta === categoriaElegida) {
                    tarjeta.classList.remove("oculto");
                } else {
                    tarjeta.classList.add("oculto");
                }
            });
        });
    });
});
