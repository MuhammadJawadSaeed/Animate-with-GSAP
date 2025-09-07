function pageOneAnimation() {
  var tl = gsap.timeline();

  tl.from("nav h1, nav h4, nav button", {
    y: -30,
    duration: 0.5,
    delay: 1,
    opacity: 0,
    stagger: 0.15,
  });
  tl.from(".center-part1 h1,.center-part1 p, .center-part1 button", {
    x: -100,
    duration: 0.8,
    opacity: 0,
    stagger: 0.15,
  });
  tl.from(
    ".center-part2 img",
    {
      opacity: 0,
      duration: 1,
      x: 200,
    },
    "-=1"
  );
  tl.from(".section1bottom img", {
    opacity: 0,
    duration: 0.4,
    y: 30,
    stagger: 0.2,
  });
  tl.from("nav i", {
    rotate: -720,
    duration: 2,
    delay: 1,
  });
}
function pageTwoAnimation(){
  var tl1 = gsap.timeline({
  scrollTrigger: {
    trigger: ".section2",
    scroller: "body",
    start: "top 60%",
    end: "top -10%",
    scrub: 2,
  },
});
tl1.from(".services",{
  y:30,
  opacity:0,
  duration:1
})

tl1.from(" #elem-left1 , #elem-left2", {
  x: -100,
  duration: 1,
  opacity: 0,
  stagger: 6,
});
tl1.from(" #elem-right1 , #elem-right2", {
  x: 100,
  duration: 1,
  opacity: 0,
  stagger: 6,
 },"-=7");

}
pageOneAnimation();
pageTwoAnimation();

