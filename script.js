gsap.registerPlugin(ScrollTrigger);


const tl = gsap.timeline({ repeat: -1, yoyo: true });

tl.to(".circle", { x: 50, duration: 1 })
  .to(".square", { y: 50, duration: 1 }, "-=0.5") 
  .to(".triangle", { rotation: 180, duration: 1 });



gsap.from(".hero-content", { y: 50, opacity: 0, duration: 1 });


gsap.utils.toArray(".card-left").forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 80%",  
            end: "top 40%",
            scrub: true,       
            markers: false     
        },
        x: -400, 
        opacity: 0
    });
});


gsap.utils.toArray(".card-right").forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
            markers: false
        },
        x: 400, 
        opacity: 0
    });
});


gsap.to(".btn-cta", {
    scale: 1.1,
    duration: 0.8,
    repeat: -1, 
    yoyo: true
});


gsap.to(".footer", {
    scrollTrigger: {
        trigger: ".footer",
        start: "top 95%",
    },
    opacity: 1,
    duration: 1
});


document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    gsap.to(".hero-visual", { x: x, y: y, duration: 0.5 });
});