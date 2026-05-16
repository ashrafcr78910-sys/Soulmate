AOS.init();

const swiper = new Swiper(".mySwiper", {

loop:true,

autoplay:{
delay:2500,
disableOnInteraction:false,
},

speed:1200,

});

function checkPassword(){

const password =
document.getElementById("passwordInput").value;

if(password === "1952007"){

document.getElementById("passwordScreen").style.display = "none";

document.getElementById("mainSite").style.display = "block";

document.getElementById("birthdayMusic").play();

document.getElementById("birthdayMusic").volume = 0.5;

}

else{

alert("الباسورد غلط 💔");

}

}