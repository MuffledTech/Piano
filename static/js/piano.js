const keys = document.querySelectorAll(".key");

function playNote(note) {
    const audio = new Audio(`/static/sounds/${note}.mp3`);
    audio.currentTime = 0;
    audio.play();
}

keys.forEach(key => {
    key.addEventListener("click", () => {
        playNote(key.dataset.note);
        key.classList.add("active");
        setTimeout(() => key.classList.remove("active"), 150);
    });
});

document.addEventListener("keydown", e => {
    const key = document.querySelector(`.key[data-key="${e.key}"]`);
    if (key) {
        playNote(key.dataset.note);
        key.classList.add("active");
    }
});

document.addEventListener("keyup", e => {
    const key = document.querySelector(`.key[data-key="${e.key}"]`);
    if (key) key.classList.remove("active");
});
