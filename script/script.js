// Mobile nav toggle
const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav ul');
if(burger){
  burger.addEventListener('click', ()=> navMenu.classList.toggle('open'));
}

// FAQ
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const item = btn.closest('.faq-item');
    item.classList.toggle('open');
  });
});

// Back-to-top button
(function(){
  const btn = document.createElement('button');
  btn.textContent = '↑';
  btn.setAttribute('aria-label','fff');
  Object.assign(btn.style, {position:'fixed', bottom:'18px', left:'18px', padding:'10px 12px',
    borderRadius:'10px', border:'1px solid rgba(0,59,163,.2)', background:'#4a8cff', color:'#fff',
    cursor:'pointer', boxShadow:'0 10px 30px rgba(7,37,91,.2)', zIndex:9999, display:'none'
  });
  document.body.appendChild(btn);
  window.addEventListener('scroll', ()=>{
    btn.style.display = window.scrollY > 600 ? 'block' : 'none';
  });
  btn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
})();

// album hero
const images = ["./assets/img/hero/1.jpg", "./assets/img/hero/2.jpg", "./assets/img/hero/3.jpg", "./assets/img/hero/4.jpg", "./assets/img/hero/5.jpg", "./assets/img/hero/6.jpg", ];
let index = 0;
 const slide = document.getElementById("slide");

setInterval(() => {
  index = (index + 1) % images.length;
  slide.src = images[index];
}, 3000);

// state
const counters = document.querySelectorAll('#num1');
  
function animateCounter(counter) {
  const target = +counter.getAttribute('data-target');
  const speed = 50;
  let count = 0;

const update = () => {
  if (count < target) {
    count += Math.ceil(target / 100);
    if (count > target) count = target;
    counter.textContent = `${count}+`;
    requestAnimationFrame(update);
  }
};
update();
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
});

counters.forEach(counter => observer.observe(counter));

// box gallery
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.gallery img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
});