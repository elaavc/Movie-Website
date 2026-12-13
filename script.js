const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

let positions = [];
let steps = [];
let originalWidths = [];

movieLists.forEach((list, i) => {

    const originalItems = Array.from(list.children);

    // Filmlerin kopyalarını listenin sonuna ekle
    originalItems.forEach(item => {
        list.appendChild(item.cloneNode(true));
    });

    const gap = parseFloat(getComputedStyle(list).columnGap);
    steps[i] = originalItems[0].offsetWidth + gap;

    positions[i] = 0;
    originalWidths[i] = steps[i] * originalItems.length;

    // Orijinal listenin sonuna gelince görünmeden başa dön
    list.addEventListener("transitionend", function() {

        if (positions[i] >= originalWidths[i]) {

            list.style.transition = "none";

            positions[i] = 0;

            list.style.transform = "translateX(0)";

            requestAnimationFrame(() => {
                list.style.transition = "";
            });
        }
    });
});

arrows.forEach((arrow, i) => {

    arrow.addEventListener("click", function() {

        positions[i] += steps[i];

        movieLists[i].style.transform =
            `translateX(-${positions[i]}px)`;

    });
});


//light mode
const items=document.querySelectorAll(".container,.movie-list-title,.navbar,.sidebar,.sidebar i,.toggle,.toggle-ball,.movie-list-filter select")
const ball= document.querySelector(".toggle-ball");
ball.addEventListener("click",function(){
items.forEach((item)=> item.classList.toggle("active"));
})