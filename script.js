const toggle = document.querySelector('#theme-toggle');
toggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? '☀' : '◐';
});

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.body.classList.add('dark');
  if (toggle) toggle.textContent = '☀';
}

const reveal = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.section, .work-row, .intro').forEach((item) => {
  item.classList.add('reveal');
  reveal.observe(item);
});
