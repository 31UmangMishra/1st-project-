var tl = gsap.timeline();

tl.from("#nav h3", {
    y:-100,duration:0.7,delay:0.4,opacity:0,stagger:0.3
})
tl.from("#main h1", {
    x:-500,duration:0.7,delay:0.4,opacity:0,stagger:0.3
})
tl.from("#img1", {
    x:100,duration:0.7,delay:0.4,opacity:0,stagger:0.3
})
tl.from("#img2", {
    x:90,duration:0.7,delay:0.4,opacity:0,stagger:0.3
})
tl.from("#img3", {
    x:80,duration:0.7,delay:0.4,opacity:0,stagger:0.3
})