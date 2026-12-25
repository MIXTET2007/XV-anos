/* =================================
   CONFIGURACIÓN DE LA CELEBRACIÓN
================================= */

const fechaEvento = new Date("2027-03-13T18:00:00").getTime();
const fechaTexto = "13 · MARZO · 2027";

document.getElementById("fecha-portada").textContent = fechaTexto;

/* =================================
   CORTINA DE APERTURA Y MÚSICA
================================= */

const portada = document.getElementById("inicio");
const botonAbrir = document.getElementById("abrirInvitacion");
const btnMusicaFlotante = document.getElementById("btnMusicaFlotante");
const musica = document.getElementById("musica");
const estado = document.getElementById("estado-musica");

async function reproducirMusica() {
    try {
        await musica.play();
        estado.textContent = "♪ Música activada";
        btnMusicaFlotante.textContent = "♫ Pausar música";
    } catch (error) {
        estado.textContent = "Revisa la ruta: Audios/El Vals De Las Mariposas.mp3";
        btnMusicaFlotante.textContent = "♫ Activar música";
    }
}

botonAbrir.addEventListener("click", async () => {
    portada.classList.add("abierta");
    document.body.classList.remove("bloqueado");
    btnMusicaFlotante.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "instant" });

    await reproducirMusica();
});

btnMusicaFlotante.addEventListener("click", async () => {
    if (musica.paused) {
        await reproducirMusica();
    } else {
        musica.pause();
        btnMusicaFlotante.textContent = "♫ Activar música";
    }
});

/* =================================
   CUENTA REGRESIVA
================================= */

function actualizarContador() {
    const ahora = Date.now();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {
        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";
        document.getElementById("mensaje-contador").textContent = "¡Hoy es el gran día!";
        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = String(horas).padStart(2, "0");
    document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
    document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}

actualizarContador();
setInterval(actualizarContador, 1000);

const numeroWhatsApp = "527752371366";

document.getElementById("btn-fotos").addEventListener("click", () => {
    const url = `https://wa.me/${numeroWhatsApp}`;
    window.open(url, "_blank", "noopener,noreferrer");
});
