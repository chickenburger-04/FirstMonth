/*==========================
OPEN LETTER ANIMATION
==========================*/

const hiddenItems = document.querySelectorAll(".hidden");

window.addEventListener("load", () => {

    hiddenItems.forEach((item, index) => {

        setTimeout(() => {

            item.classList.add("show");

        }, index * 900);

    });

});


/*==========================
FLOATING PETALS
==========================*/

const petals = document.querySelector(".petals");

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration =
        (Math.random() * 6 + 7) + "s";

    petal.style.opacity =
        Math.random() * .5 + .3;

    petal.style.transform =
        `scale(${Math.random() * .8 + .5})`;

    petals.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 13000);

}

setInterval(createPetal, 350);


/*==========================
PAPER ENTRANCE
==========================*/

const paper = document.getElementById("paper");

paper.style.opacity = "0";
paper.style.transform = "translateY(80px) scale(.95)";

window.addEventListener("load", () => {

    setTimeout(() => {

        paper.style.transition = "1.2s ease";

        paper.style.opacity = "1";

        paper.style.transform = "translateY(0) scale(1)";

    }, 300);

});


/*==========================
SIGNATURE EFFECT
==========================*/

const signature = document.querySelector(".signature");

setInterval(() => {

    signature.animate([

        { transform: "scale(1)" },

        { transform: "scale(1.05)" },

        { transform: "scale(1)" }

    ], {

        duration: 1800

    });

}, 4000);


/*==========================
SMOOTH SCROLL
==========================*/

document.documentElement.style.scrollBehavior = "smooth";