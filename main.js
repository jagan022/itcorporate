document.addEventListener('DOMContentLoaded', () => {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const currentPath = window.location.pathname.split('/').pop() || 'itcorporate.html';
  const header = document.querySelector('.site-header');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPath)) {
      link.classList.add('active');
    }
  });

  const toggleHeaderState = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
  };

  toggleHeaderState();
  window.addEventListener('scroll', toggleHeaderState, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const form = document.querySelector('form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      feedback.textContent = 'Thanks! Our team will follow up within one business day.';
      feedback.style.color = '#8ee7ff';
      form.reset();
    });
  }
});
