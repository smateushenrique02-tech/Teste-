const cars = [
  { name: "Ferrari", img: "ferrari.png", desc: "Motor V8/V12 de alto giro, tração traseira e som inconfundível.", link: "#" },
  { name: "Lamborghini", img: "lamborghini.png", desc: "Design agressivo em linhas cortadas e desempenho insano na pista.", link: "#" },
  { name: "Porsche", img: "porsche.png", desc: "Equilíbrio perfeito para uso diário e track day, engenharia alemã.", link: "#" },
  { name: "McLaren", img: "mclaren.png", desc: "Carroceria leve em fibra de carbono e aerodinâmica ativa.", link: "#" },
  { name: "Bugatti", img: "bugatti.png", desc: "Hipercarro com números absurdos e luxo no interior.", link: "#" }
];

const img = document.getElementById("carImg");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const cta = document.getElementById("cta");
const curr = document.getElementById("current");
const bars = document.querySelectorAll(".count .bar");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsWrap = document.querySelector(".dots");

let index = 0;
let isAnimating = false;

cars.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Ir para ${i + 1}`);
  b.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(b);
});

function syncDots(){
  [...dotsWrap.children].forEach((d,i)=> d.classList.toggle("active", i===index));
}
function syncBars(){
  bars.forEach((b,i)=> b.classList.toggle("active", i <= (index % bars.length)));
}
function pad(n){ return String(n+1).padStart(2,"0"); }

function setSlide(i, direction = 1){
  if(isAnimating) return;
  isAnimating = true;
  img.classList.add("fade-out");
  title.classList.add("fade-out");
  desc.classList.add("fade-out");
  img.classList.toggle("tilt-in", direction>0);

  setTimeout(()=>{
    const item = cars[i];
    img.src = item.img;
    img.alt = item.name;
    title.textContent = item.name;
    desc.textContent = item.desc;
    cta.href = item.link;
    curr.textContent = pad(i);
    syncDots(); syncBars();
    img.classList.remove("fade-out","tilt-in");
    img.classList.add("tilt-reset");
    title.classList.remove("fade-out");
    desc.classList.remove("fade-out");
    setTimeout(()=> {
      img.classList.remove("tilt-reset");
      isAnimating = false;
    }, 350);
  }, 220);
}

function goTo(i, dir = 1){ index = (i + cars.length) % cars.length; setSlide(index, dir); }
function next(){ goTo(index+1, +1); }
function prev(){ goTo(index-1, -1); }

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);
window.addEventListener("keydown", e=>{ if(e.key==="ArrowRight") next(); if(e.key==="ArrowLeft")  prev(); });

let touchX = null;
window.addEventListener("touchstart", e => touchX = e.changedTouches[0].clientX, {passive:true});
window.addEventListener("touchend", e => {
  if(touchX==null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 50) (dx<0 ? next() : prev());
  touchX = null;
}, {passive:true});

setSlide(0);