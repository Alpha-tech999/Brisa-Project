// 0nscroll animation
const observer = new
IntersectionObserver(enteries => {enteries.forEach(entry => {if (entry.isIntersecting){
    entry.target.classList.add('appear');
    observer.unobserve(entry.target);
}
});
});
document.querySelectorAll('.main-1').forEach(el => observer.observe(el));

// Text type in
// const msg = "AI Innovation for Business";
// let i = 0;
// function type(){
//     if (i < msg.length) {
//         Text.innerHTML += msg.charAt(i);
//         i++;
//         setTimeout(type, 1500);
//     }
// }
// type();