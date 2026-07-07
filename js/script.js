// Typing effect for role line
const roles = ['"Java Full Stack Developer"', '"Spring Boot + React"', '"REST API Builder"', '"MySQL & JPA"'];
const el = document.getElementById('typedRole');
let ri = 0, ci = 0, deleting = false;

function tick(){
  const current = roles[ri];
  if(!deleting){
    ci++;
    el.textContent = current.slice(0, ci);
    if(ci === current.length){
      deleting = true;
      setTimeout(tick, 1400);
      return;
    }
  } else {
    ci--;
    el.textContent = current.slice(0, ci);
    if(ci === 0){
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(tick, deleting ? 35 : 60);
}
tick();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, {threshold:0.15});
revealEls.forEach(el => io.observe(el));

// Active tab on scroll
const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('section[id]');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      tabs.forEach(t => t.classList.remove('active'));
      const match = document.querySelector('.tab[data-tab="'+entry.target.id+'"]');
      if(match) match.classList.add('active');
    }
  });
}, {rootMargin:'-45% 0px -50% 0px'});
sections.forEach(s => spy.observe(s));

// Photo fallback: if assets/profile.jpg is missing, show initials instead
const photoImg = document.getElementById('profilePhoto');
const photoFallback = document.getElementById('photoFallback');
if(photoImg){
  photoImg.addEventListener('error', () => {
    photoImg.style.display = 'none';
    if(photoFallback) photoFallback.style.display = 'flex';
  });
}
