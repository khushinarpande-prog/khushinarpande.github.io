function openBoard(image, title){

document.getElementById("popup").style.display="flex";

document.getElementById("popup-img").src=image;

document.getElementById("popup-title").innerHTML=title;

}

function closeBoard(){

document.getElementById("popup").style.display="none";

}