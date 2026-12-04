
function openSurprise() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("mainContent").classList.remove("hidden");

    makeHearts();
}

function makeHearts() {
    const container = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.innerHTML = ["💜", "♡", "💕", "🌸", "✨"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 7500);
    }
}

// Photo enlargement
function showPhoto(photo) {
    document.getElementById("expandedPhoto").src = photo.src;
    document.getElementById("photoModal").style.display = "flex";
}

function closePhoto() {
    document.getElementById("photoModal").style.display = "none";
}

// Background music
function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");
    const record = document.getElementById("record");

    if (music.paused) {
        music.play().then(() => {
            button.textContent = "⏸ Pause our song";
            record.classList.add("playing");
        }).catch(() => {
            alert("Please check that your music file is in the music folder!");
        });
    } else {
        music.pause();
        button.textContent = "▶ Play our song";
        record.classList.remove("playing");
    }
}

// Automatically keep the heart animation going
setInterval(makeHearts, 3500);

const loveMessage = `My Sweetie,

Every moment with you is something I treasure.
You make my ordinary days feel special, and
I am grateful to have you in my life.

I hope this little website reminds you of how
much you mean to me.

I love you, always. 💜`;

function typeLoveLetter() {
    const letter = document.getElementById("loveNote");

    if (!letter || letter.dataset.started === "true") return;

    letter.dataset.started = "true";

    let index = 0;

    function type() {
        if (index < loveMessage.length) {
            letter.textContent += loveMessage.charAt(index);
            index++;
            setTimeout(type, 45);
        }
    }

    type();
}
typeLoveLetter();