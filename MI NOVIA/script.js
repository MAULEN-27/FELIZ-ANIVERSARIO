const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const arrowContainer = document.getElementById("arrow-container");
const text = document.getElementById("instruction");
const music = document.getElementById("music");

let heartInterval;
let heartCount = 0;
let maxHearts = 30; // empieza suave

envelope.addEventListener("click", openEnvelope);

envelope.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        openEnvelope();
    }
});

function openEnvelope() {

    envelope.classList.add("fade-out");
    text.style.display = "none";
    arrowContainer.style.display = "none";

    document.body.classList.add("open");

    // 🎶 Música empieza muy suave
    music.volume = 0.05;
    music.play().catch(() => {});

    // 🎧 Subida progresiva de volumen
    fadeInMusic();

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "block";
        startHearts();
    }, 600);

    // 💥 Cuando llega al coro (1:07 = 67 segundos)
    setTimeout(() => {
        maxHearts = 80; // más corazones en el momento fuerte
    }, 67000);
}

/* 🎵 Aumentar volumen poco a poco */
function fadeInMusic() {
    let interval = setInterval(() => {
        if (music.volume < 0.4) {
            music.volume += 0.01;
        } else {
            clearInterval(interval);
        }
    }, 800);
}

/* 💗 Corazones */
function startHearts() {

    heartInterval = setInterval(() => {

        if (heartCount >= maxHearts) return;

        heartCount++;

        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.textContent = "💗";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (16 + Math.random() * 26) + "px";
        heart.style.animationDuration = (6 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 10000);

    }, 400);
}

