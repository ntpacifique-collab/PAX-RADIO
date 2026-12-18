
const player = document.getElementById("radio-player");
const statusText = document.getElementById("radio-status");

player.addEventListener("play", function () {
    statusText.textContent = "Ugerageza kumva Radio PAX...";
});

player.addEventListener("playing", function () {
    statusText.textContent = "Radio iri gutambuka.";
});

player.addEventListener("error", function () {
    statusText.textContent = "Nta muyoboro urimo gutambuka ubu.";
});

player.addEventListener("pause", function () {
    statusText.textContent = "Radiyo ihagaritswe.";
});
