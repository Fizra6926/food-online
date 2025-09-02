
let menu = document.querySelector(".menu-icon");
let navvar = document.querySelector(".navbar");

menu.onclick = ()  => {
    menu.classList.toggle("move");
    navvar.classList.toggle("open-menu");
}

window.onscroll = ()  => {
    menu.classList.remove("move");
    navvar.classList.remove("open-menu");
};


const animate = scrollReveal({
    origin:"top",
    distance:"60px",
    duration:"2500",
delay:"400",
});

animate.reveal(".home-text",{origin:"left"});
animate.reveal(".home-Img",{origin:"bottom"});
animate.reveal(".heading",{origin:"top"});

animate.reveal("header,.feature-box,.feature-menu-box,.m-item-box,.t-box",
{
  interval:100,
}
);