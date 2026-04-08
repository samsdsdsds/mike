// onclicks
// heder menu

const btn = document.querySelector(".more");
const menu = document.querySelector(".nav");
const img = document.querySelector(".ham");

const menuOpen = () => {
    menu.classList.toggle("active")
    if (menu.classList.contains("active")) {
        img.src = './img/krestik.png';
    } else {
        img.src = './img/Hamburger_icon.svg.png';
    }
}


// reviews

const btnR = document.querySelector(".btn");

btnR.addEventListener("click", () => {
    document.getElementById("reviews").scrollIntoView({ behavior: "smooth" });
});








// mouse move

const carImg = document.querySelector('.img-main');

window.addEventListener('mousemove', (e) => {

    const position = e.clientX / window.innerWidth;
    

    carImg.style.opacity = 0.5 + (position * 0.5);
});





// scroll

// 1

const reverals = document.querySelectorAll(".reveral");

window.addEventListener("scroll", () => {

    

    for(let i = 0; i < reverals.length; i++){
        const windowHeight = window.innerHeight;
        const elementTop =  reverals[i].getBoundingClientRect().top;
        const elementVisible = 250;

        if (i === 0) {
            console.log(`Элемент 0: Top=${Math.round(elementTop)}, Порог=${windowHeight - elementVisible}`);
        }


        if(elementTop < windowHeight - elementVisible){
            reverals[i].classList.add("active");
        }
    }

})


// 2


window.addEventListener("scroll", () => {
    const progress = document.querySelector(".progress-bar");

    const windowScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;

    progress.style.width = scrolled + "%";
})

