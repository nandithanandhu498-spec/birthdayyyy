const PASSWORD="2007"; // Change to her birth year

function checkPassword(){

let pass=document.getElementById("password").value;

if(pass===PASSWORD){

window.location.href="puzzle.html";

}
else{

document.getElementById("message").innerHTML=
"❌ Wrong Birth Year";

document.getElementById("message").style.color="#fff";

}

}
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

function toggleMusic() {

    if (isPlaying) {
        bgMusic.pause();
        localStorage.setItem("musicPlaying", "false");
        musicBtn.innerHTML = "▶ Play Music";
    } else {
        bgMusic.play();
        localStorage.setItem("musicPlaying", "true");
        musicBtn.innerHTML = "⏸ Pause Music";
    }

    isPlaying = !isPlaying;
}
window.addEventListener("load", () => {

    if (localStorage.getItem("musicPlaying") === "true") {

        bgMusic.play().catch(() => {});

        musicBtn.innerHTML = "⏸ Pause Music";

        isPlaying = true;
    }

});