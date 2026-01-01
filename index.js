console.log("JS is working");

//Text animation
gsap.from("#text", {
    scale: 0,
    rotation: 360,
    duration: 2,
    ease:  "Bounce.out"
});

//Gliter animation
for (let i = 0; i < 100; i++) {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    document.body.appendChild(sparkle);

    gsap.set(sparkle, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
    scale: Math.random()
    });

    gsap.toString(sparkle, {
        y: "+=150",
        opacity: 0,
        duration: Math.random() * 2 + 1,
        repeat: -1,
        delay: Math.random()
    });
}


// WebGLSampler.from("text", {
//     scale: 0,
//     rotation: 360,
//     duration: 2,
//     ease: "bounce.out"
// })