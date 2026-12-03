
// Welcome surprise button
function showMessage() {
    document.querySelector(".message-section")
        .scrollIntoView({ behavior: "smooth" });
}

// Open and close the love letter
function openLetter() {
    const letter = document.getElementById("loveLetter");

    if (letter.style.display === "block") {
        letter.style.display = "none";
    } else {
        letter.style.display = "block";
    }
}

// Final birthday surprise
function finalSurprise() {
    const message = document.getElementById("finalMessage");

    message.innerHTML =
        "I LOVE YOU, CHARAN! ❤️🥹<br>" +
        "You are my favourite part of every day! 💗";

    createHearts(35);

    message.scrollIntoView({ behavior: "smooth" });
}

// Create floating hearts
function createHearts(number = 8) {
    const container = document.getElementById("hearts");

    for (let i = 0; i < number; i++) {
        const heart = document.createElement("div");

        heart.className = "heart";
        heart.innerHTML = ["❤️", "💕", "💗", "💖", "💜"][
            Math.floor(Math.random() * 5)
        ];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration = (4 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 9000);
    }
}

// Automatically create a few floating hearts
setInterval(() => {
    createHearts(2);
}, 1200);
