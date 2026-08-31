/* =========================================
   PAGE SYSTEM
========================================= */

let currentPage = 1;

const totalPages = 4;

const pages = document.querySelectorAll(".page");

const dots = document.querySelectorAll(".dot");

const pageText =
    document.getElementById("pageText");

const backButton =
    document.getElementById("backButton");

const nextButton =
    document.getElementById("nextButton");


function showPage(pageNumber) {

    currentPage = pageNumber;


    /* Hide every page */

    pages.forEach((page, index) => {

        page.classList.remove("active");

        if (index + 1 === pageNumber) {
            page.classList.add("active");
        }

    });


    /* Update dots */

    dots.forEach((dot, index) => {

        dot.classList.remove("active");

        if (index + 1 === pageNumber) {
            dot.classList.add("active");
        }

    });


    /* Update page number */

    pageText.textContent =
        `${pageNumber} / ${totalPages}`;


    /* Navigation */

    backButton.disabled =
        pageNumber === 1;

    nextButton.disabled =
        pageNumber === totalPages;


    /* Page-specific animation */

    if (pageNumber === 4) {

        setTimeout(() => {
            createSmallHearts();
        }, 500);

    }

}


/* =========================================
   NEXT PAGE
========================================= */

function nextPage() {

    if (currentPage < totalPages) {

        showPage(currentPage + 1);

    }

}


/* =========================================
   PREVIOUS PAGE
========================================= */

function previousPage() {

    if (currentPage > 1) {

        showPage(currentPage - 1);

    }

}


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "ArrowRight") {
            nextPage();
        }

        if (event.key === "ArrowLeft") {
            previousPage();
        }

    }
);


/* =========================================
   CONFETTI
========================================= */

function celebrate() {

    const colors = [

        "#ff3f7f",
        "#ff7fa8",
        "#ffc1d5",
        "#ffffff",
        "#e91e63",
        "#ffd166",
        "#ff91b8"

    ];


    for (let i = 0; i < 160; i++) {

        const confetti =
            document.createElement("div");

        confetti.className =
            "confetti";


        confetti.style.left =
            Math.random() * 100 + "vw";


        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];


        confetti.style.animationDuration =
            (2.5 + Math.random() * 2.5) + "s";


        confetti.style.animationDelay =
            Math.random() * .8 + "s";


        confetti.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        document.body.appendChild(confetti);


        setTimeout(() => {

            confetti.remove();

        }, 6000);

    }


    /* Change button */

    const button =
        document.querySelector(".celebrate-button");

    button.innerHTML =
        "You deserve all the happiness! 💗";


    button.style.pointerEvents =
        "none";


    /* More hearts */

    for (let i = 0; i < 25; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 100);

    }

}


/* =========================================
   SMALL FLOATING HEARTS
========================================= */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.innerHTML =
        ["♡", "♥", "💗", "💖", "💕"]
        [Math.floor(Math.random() * 5)];


    heart.style.position =
        "fixed";


    heart.style.left =
        Math.random() * 100 + "vw";


    heart.style.bottom =
        "-30px";


    heart.style.zIndex =
        "90";


    heart.style.color =
        "#ff7fa8";


    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";


    heart.style.pointerEvents =
        "none";


    heart.style.animation =
        "heartRise 4s linear forwards";


    document.body.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 4500);

}


/* Add dynamic animation */

const heartStyle =
document.createElement("style");

heartStyle.innerHTML = `

@keyframes heartRise {

    0% {

        transform:
            translateY(0)
            rotate(0);

        opacity: 0;

    }

    15% {
        opacity: 1;
    }

    100% {

        transform:
            translateY(-100vh)
            rotate(360deg);

        opacity: 0;

    }

}

`;

document.head.appendChild(heartStyle);


/* =========================================
   START
========================================= */

showPage(1);