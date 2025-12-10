gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline();

tl.to(".hero-logo", { duration: 1, opacity: 1, scale: 1, ease: "back.out(1.7)" })
    .to(".hero h1", { duration: 0.8, opacity: 1, y: -20 }, "-=0.5")
    .to(".hero-subtitle", { duration: 0.8, opacity: 1, y: -10 }, "-=0.6");

gsap.utils.toArray(".card").forEach((card, i) => {
    const direction = i % 2 === 0 ? -window.innerWidth : window.innerWidth;
    
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 50%",
            scrub: 1
        },
        x: direction,
        opacity: 0,
        rotation: i % 2 === 0 ? -10 : 10,
        duration: 1
    });
});

gsap.to(".btn-cta", {
    scale: 1.1,
    boxShadow: "0 0 35px rgba(14, 165, 233, 0.8)",
    duration: 0.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to("footer", {
    scrollTrigger: {
        trigger: "footer",
        start: "top 100%", 
        toggleActions: "play none none reverse"
    },
    opacity: 1,
    duration: 1.5
});

const heroSection = document.querySelector('.hero');
const heroLogo = document.querySelector('.hero-logo');

heroSection.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    
    gsap.to(heroLogo, {
        x: x,
        y: y,
        duration: 0.5,
        ease: "power2.out"
    });
});