/* const flowers = document.querySelector(".flowers");

const lavender = [
    "🪻"
];

function createFlower(){

    const flower = document.createElement("span");

    flower.classList.add("flower");

    flower.innerHTML = lavender[0];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize = Math.random() * 20 + 20 + "px";

    flower.style.animationDuration = Math.random() * 6 + 8 + "s";

    flower.style.opacity = Math.random() * 0.3 + 0.1;

    flowers.appendChild(flower);

    setTimeout(() => {

        flower.remove();

    },14000);

}

setInterval(createFlower,700); */

for(let i = 0; i < 20; i++){

    setTimeout(createPetal, i * 200);

}

const flowers = document.querySelector(".flowers");

function createPetal(){

    const petal = document.createElement("span");

    petal.classList.add("flower");

    petal.style.left = Math.random()*100 + "vw";

    petal.style.width = (8 + Math.random()*8) + "px";

    petal.style.height = (14 + Math.random()*12) + "px";

    petal.style.animationDuration = (8 + Math.random()*8) + "s";

    petal.style.animationDelay = Math.random()*2 + "s";

    petal.style.opacity = .15 + Math.random()*.25;

    petal.style.transform =
        `rotate(${Math.random()*360}deg)`;

    flowers.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },17000);

}

setInterval(createPetal,250);

