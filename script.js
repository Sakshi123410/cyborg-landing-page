const revealElements = document.querySelectorAll(
    '.feature-card, .about, .stat-box, .contact'
);

window.addEventListener('scroll', () => {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){
            element.classList.add('active');
        }
    });

});

revealElements.forEach((element)=>{
    element.classList.add('reveal');
});