// Thread dots: highlight based on which section is in view
const dots = document.querySelectorAll('.thread__dot');
const sections = document.querySelectorAll('[data-thread]');

const dotMap = {};
dots.forEach(dot => { dotMap[dot.dataset.target] = dot; });

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.dataset.thread;
    if (entry.isIntersecting) {
      Object.values(dotMap).forEach(d => d.classList.remove('is-active'));
      if (dotMap[id]) dotMap[id].classList.add('is-active');
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

// Click a thread dot to jump to its section
dots.forEach(dot => {
  dot.style.cursor = 'pointer';
  dot.addEventListener('click', () => {
    const target = document.getElementById(dot.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Reveal project cards as they enter the viewport
const projects = document.querySelectorAll('.project');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

projects.forEach(p => revealObserver.observe(p));
