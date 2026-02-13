function showProfile() {
    const num = document.getElementById("playerNumber").value;
    const img = document.getElementById("profileImg");
    const text = document.getElementById("playerText");
    const box = document.getElementById("profileBox");

    if (num < 1 || num > 63) {
        alert("Enter number between 1 and 60");
        return;
    }

    img.src = `images/${num}.jpeg`;
    text.innerText = `PLAYER ${num}`;
    box.style.display = "flex";
}

function openFullScreen() {
    const img = document.getElementById("profileImg");

    if (img.requestFullscreen) {
        img.requestFullscreen();
    }
}
