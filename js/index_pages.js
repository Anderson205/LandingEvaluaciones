// Logo del Ministerio de Educación (desde la izquierda)
gsap.from(".header_p", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
});


gsap.from(".card", {
    x: -100, // Desde la izquierda
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    stagger: 0.2, // Cascada
    // Sin delay: se anima desde el inicio
});

// Efecto hover con GSAP
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        gsap.to(card, {
            y: -5,
            boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)",
            duration: 0.3,
            ease: "power2.out",
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card, {
            y: 0,
            boxShadow: "0 8px 16px rgba(0, 26, 90, 0.1)",
            duration: 0.3,
            ease: "power2.inOut",
        });
    });
});

// Logo del Ministerio de Educación (desde la izquierda)
gsap.from(".logo_fdv", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
});

// Logo Fuente de Vida (desde la derecha)
gsap.from(".frase", {
    y: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.2,
});

gsap.from(".container_info", {
    x: -180, // Desde la izquierda
    opacity: 0,
    duration: 1,
    ease: "power2.out",
});