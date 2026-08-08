/* =========================================
   ELEMENTOS
========================================= */

const lockScreen = document.getElementById("lockScreen");
const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

const passwordInput = document.getElementById("passwordInput");
const passwordBtn = document.getElementById("passwordBtn");
const passwordError = document.getElementById("passwordError");

const startBtn = document.getElementById("startBtn");

const letterText = document.getElementById("letterText");

const musicBtn = document.getElementById("musicBtn");
const backgroundMusic = document.getElementById("backgroundMusic");


/* =========================================
   CONFIGURACIÓN
========================================= */

const PASSWORD = "Amikita bonita";

const letterMessage = `Quiero que sepas algo que quizá no te digo
todo lo que debería...

Eres una persona demasiado importante
para mí y me alegra muchísimo haberte
conocido.

Gracias por cada momento, cada risa,
cada conversación y cada recuerdo
que hemos ido creando.

A veces las personas llegan a nuestra vida
sin saber todo lo bonito que van a dejar
en ella.

Y tú eres una de esas personas.

Solo quería hacerte esta pequeña sorpresa
para recordarte que tu amistad significa
muchísimo para mí.

Nunca olvides lo increíble que eres. 💖`;


/* =========================================
   FUNCIONES GENERALES
========================================= */

function show(element) {
    if (element) {
        element.classList.remove("hidden");
    }
}

function hide(element) {
    if (element) {
        element.classList.add("hidden");
    }
}


/* =========================================
   CONTRASEÑA
========================================= */

function checkPassword() {

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === PASSWORD) {

        passwordError.classList.remove("show");

        passwordBtn.disabled = true;

        setTimeout(() => {

            hide(lockScreen);
            show(welcome);

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 500);

    } else {

        passwordError.classList.add("show");

        passwordInput.value = "";

        passwordInput.focus();

        passwordInput.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-8px)" },
                { transform: "translateX(8px)" },
                { transform: "translateX(-5px)" },
                { transform: "translateX(5px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 350
            }
        );
    }
}


passwordBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        checkPassword();
    }

});


/* =========================================
   COMENZAR
========================================= */

startBtn.addEventListener("click", () => {

    hide(welcome);
    show(mainContent);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    startTyping();

    /* Intentar reproducir la primera canción */
    playMusic();

});


/* =========================================
   EFECTO DE ESCRITURA
========================================= */

let typingStarted = false;

function startTyping() {

    if (typingStarted) {
        return;
    }

    typingStarted = true;

    letterText.textContent = "";

    let index = 0;

    const speed = 32;

    function typeCharacter() {

        if (index < letterMessage.length) {

            letterText.textContent += letterMessage.charAt(index);

            index++;

            setTimeout(typeCharacter, speed);

        }

    }

    typeCharacter();
}


/* =========================================
   MÚSICA
========================================= */

const songs = [
    "music1.mp3",
    "music2.mp3"
];

let currentSong = 0;
let musicPlaying = false;


/* =========================================
   CARGAR CANCIÓN
========================================= */

function loadSong() {

    backgroundMusic.src = songs[currentSong];

    backgroundMusic.load();

}


/* =========================================
   REPRODUCIR MÚSICA
========================================= */

function playMusic() {

    backgroundMusic.play()
        .then(() => {

            musicPlaying = true;

            musicBtn.textContent = "🔊";

        })
        .catch((error) => {

            console.error(
                "No se pudo reproducir la música:",
                error
            );

            musicPlaying = false;

            musicBtn.textContent = "🎵";

        });

}


/* =========================================
   BOTÓN DE MÚSICA
========================================= */

musicBtn.addEventListener("click", () => {

 

    if (musicPlaying) {

        backgroundMusic.pause();

    } else {

        playMusic();

    }

});


/* =========================================
   CUANDO EMPIEZA LA MÚSICA
========================================= */

backgroundMusic.addEventListener("play", () => {

    musicPlaying = true;

    musicBtn.textContent = "🔊";

});


/* =========================================
   CUANDO SE PAUSA
========================================= */

backgroundMusic.addEventListener("pause", () => {

    musicPlaying = false;

    musicBtn.textContent = "🎵";

});


/* =========================================
   CUANDO TERMINA UNA CANCIÓN
========================================= */

backgroundMusic.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong();

    playMusic();

});


/* =========================================
   CARGAR PRIMERA CANCIÓN
========================================= */

loadSong();


/* =========================================
   PARTÍCULAS
========================================= */

function createParticle() {

    const particle = document.createElement("span");

    particle.textContent =
        Math.random() > 0.5 ? "✦" : "·";

    particle.style.position = "fixed";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.top = "105vh";

    particle.style.fontSize =
        Math.random() * 10 + 6 + "px";

    particle.style.opacity =
        Math.random() * 0.6 + 0.2;

    particle.style.pointerEvents = "none";

    particle.style.zIndex = "1";

    document
        .getElementById("particles")
        .appendChild(particle);

    const duration =
        Math.random() * 6000 + 5000;

    particle.animate(
        [
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 0
            },
            {
                opacity: 1
            },
            {
                transform:
                    `translateY(-${window.innerHeight + 150}px) rotate(360deg)`,
                opacity: 0
            }
        ],
        {
            duration: duration,
            easing: "linear"
        }
    ).onfinish = () => {

        particle.remove();

    };

}


/* Crear partículas continuamente */

setInterval(createParticle, 700);


/* =========================================
   EFECTO AL HACER SCROLL
========================================= */

const sections =
    document.querySelectorAll(".content-section");


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(35px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 900,
                        easing: "ease-out",
                        fill: "forwards"
                    }
                );

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach((section) => {

    observer.observe(section);

});


/* =========================================
   MENSAJE INICIAL
========================================= */


