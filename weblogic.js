var swiper = new Swiper(".home", {
    spaceBetween: 30,
    centeredSlides: true,
    loop: true, // Enables infinite looping
    autoplay: {
        delay: 3000, // Auto-slide every 2.5 seconds
        disableOnInteraction: false, // Allows manual interaction
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});

let menu= document.querySelector('#menu-icon');
let navbar= document.querySelector('.navbar');

menu.onclick=() => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll=()=>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

