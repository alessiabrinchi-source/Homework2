let div = document.getElementById("message");

document.getElementById("cambiaTesto").onclick = function() {
    div.innerHTML = "Testo modificato con JS esterno!";
};

document.getElementById("cambiaColore").onclick = function() {
    div.style.color = "blue";
};

document.getElementById("cambiaStile").onclick = function() {
    div.style.fontSize = "30px";
};

document.getElementById("reset").onclick = function(){
    div.innerHTML = "Testo iniziale";
    div.style.color = "black";
    div.style.fontSize = "16px";
    div.style.fontFamily = "Times New Roman";
};