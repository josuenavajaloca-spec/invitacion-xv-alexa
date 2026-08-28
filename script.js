function abrirInvitacion() {

    const portada = document.querySelector(".portada");
    const invitacion = document.getElementById("invitacion");
    const musica = document.getElementById("musica");


    // 🎵 Iniciar música al abrir la invitación
    if (musica) {
        musica.volume = 0.5;
        musica.play().catch(error => {
            console.log("La música no pudo reproducirse:", error);
        });
    }


    // Ocultar portada
    portada.classList.add("oculta");


    // Esperar un poquito antes de mostrar la invitación
    setTimeout(() => {

        invitacion.classList.add("visible");

        const libro = document.querySelector(".libro");

        setTimeout(() => {
            libro.classList.add("abierto");
        }, 300);

        invitacion.scrollIntoView({
            behavior: "smooth"
        });

    }, 500);

}

// =========================================
// CREAR PÉTALOS DE ROSA
// =========================================

const contenedorPetalos = document.querySelector(".petalos");

for (let i = 0; i < 18; i++) {

    const petalo = document.createElement("div");

    petalo.classList.add("petalo");

    petalo.style.left = Math.random() * 100 + "%";

    petalo.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    petalo.style.animationDelay =
        Math.random() * 6 + "s";

    petalo.style.transform =
        `scale(${0.6 + Math.random() * 0.8})`;

    contenedorPetalos.appendChild(petalo);
}
// ==========================================
// ✨ PARTÍCULAS DORADAS
// ==========================================

const contenedorParticulas = document.querySelector(".particulas-doradas");

for (let i = 0; i < 35; i++) {

    const particula = document.createElement("span");

    particula.classList.add("particula");

    particula.style.left = Math.random() * 100 + "%";
    particula.style.top = Math.random() * 100 + "%";

    particula.style.animationDelay = Math.random() * 5 + "s";

    particula.style.animationDuration =
        (2 + Math.random() * 4) + "s";

    particula.style.transform =
        `scale(${0.4 + Math.random() * 1.2})`;

    contenedorParticulas.appendChild(particula);
}


// ==========================================
// ✨ LUCES FLOTANTES
// ==========================================

const contenedorLuces = document.querySelector(".luces-flotantes");

for (let i = 0; i < 15; i++) {

    const luz = document.createElement("span");

    luz.classList.add("luz-flotante");

    luz.style.left = Math.random() * 100 + "%";
    luz.style.top = Math.random() * 100 + "%";

    luz.style.animationDelay = Math.random() * 6 + "s";

    luz.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    contenedorLuces.appendChild(luz);
}