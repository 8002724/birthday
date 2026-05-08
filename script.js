// images
let images = ["photo.jpeg", "photo1.jpeg", "photo2.jpeg"];
let index = 0;

// message
const text = `
Happy Birthday dear 3 months together 90 % chaos rest love , and i am damn sure this will continue stll together
thats day of my gliteering eyes so happy birthday to my glitter . 
 ❤️
`;

let i = 0;

// open wish
function openWish() {
    document.getElementById("song").play();

    document.getElementById("surprise").style.display = "block";

    startSlideshow();
    typeText();
    hearts();
}

// slideshow
function startSlideshow() {
    document.getElementById("slide").src = images[0];

    setInterval(() => {
        index = (index + 1) % images.length;
        document.getElementById("slide").src = images[index];
    }, 2000);
}

// typing
function typeText() {
    if (i < text.length) {
        document.getElementById("msg").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeText, 40);
    }
}

// 🤍 WHITE FLOATING HEARTS
function hearts() {
    setInterval(() => {
        let h = document.createElement("div");
        h.classList.add("heart");
        h.innerHTML = "🤍";

        h.style.left = Math.random() * window.innerWidth + "px";
        h.style.fontSize = (12 + Math.random() * 18) + "px";

        document.body.appendChild(h);

        setTimeout(() => h.remove(), 6000);
    }, 250);
}