const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    console.log(entry)
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// gets the slider and slides
// slider is used to change pos and slides are used to figure out the # of slides
const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
let index1 = 0;
function change(amount) {
  /* "%" is modulus or a math operation that returns the remainder
  this ensures that the value resets after reaching a max value */
  index1 = (index1 + amount) % slides.length;
  slider.style.transform = `translateX(-${index1 * 100}%)`;
};
function next() {
  change(1);
  clearInterval(inter);
  inter = setInterval(() => next(), 3000);
};
function prev() {
  change(slides.length - 1);
  clearInterval(inter);
  inter = setInterval(() => next(), 3000);
};
/* interval for the slide movement
this is reset after pressing the buttons so the user doesn't fight against the automatic slide movement*/
let inter = setInterval(() => next(), 3000);

const scroller = document.querySelector(".scroller");
const scrollEl = document.querySelectorAll(".scroll-element");
const interval = 5000
let index = 0;
function getSlideWidth() {
  const el = scrollEl[0];
  const style = getComputedStyle(el);
  const margin = parseFloat(style.marginLeft) + parseFloat(style.marginRight);
  return el.offsetWidth + margin;
}
function scroll(amount) {
  index = (index + amount) % (scrollEl.length - 2);
  scroller.style.transform = `translateX(-${index * getSlideWidth()}px)`;
};
function sNext() {
  scroll(1);
  
clearInterval(ScrollInter);
  ScrollInter = setInterval(() => sNext(), interval);
};
function sPrev() {
  scroll(scrollEl.length - 1);
  clearInterval(ScrollInter);
  ScrollInter = setInterval(() => sNext(), interval);
};
let ScrollInter = setInterval(() => sNext(), interval);