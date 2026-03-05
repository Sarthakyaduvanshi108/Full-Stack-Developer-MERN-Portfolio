// Smooth scroll for navbar links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const id = this.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({behavior:'smooth'});
  });
});

// Hero photo animation every time in view
const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // reset for repeat
    }
  });
},{threshold:0.3});
const photoBox = document.querySelector('.photo-box');
if(photoBox) heroObserver.observe(photoBox);

// Projects animation every time in view
const projectObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const cards = entry.target.querySelectorAll('.project-card');
      cards.forEach((card,i)=>{
        setTimeout(()=> card.classList.add('visible'), i*150);
      });
    } else {
      const cards = entry.target.querySelectorAll('.project-card');
      cards.forEach(card=> card.classList.remove('visible')); // reset
    }
  });
},{threshold:0.2});
const projectSection = document.querySelector('#projects');
if(projectSection) projectObserver.observe(projectSection);

// Certificates animation every time in view
const certificateObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const cards = entry.target.querySelectorAll('.certificate-card');
      cards.forEach((card,i)=>{
        setTimeout(()=> card.classList.add('visible'), i*150);
      });
    } else {
      const cards = entry.target.querySelectorAll('.certificate-card');
      cards.forEach(card=> card.classList.remove('visible')); // reset
    }
  });
},{threshold:0.2});
const certificateSection = document.querySelector('#certificates');
if(certificateSection) certificateObserver.observe(certificateSection);

// Contact form feedback
const form = document.querySelector('.contact form');
if(form){
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(()=>{
      btn.textContent = 'Message Sent';
      btn.style.background = '#28a745';
      setTimeout(()=>{
        btn.textContent = 'Send Message';
        btn.style.background = '#f97316';
        btn.disabled = false;
        form.reset();
      },1500);
    },1000);
  });
}
