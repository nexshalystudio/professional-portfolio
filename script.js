const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

let selectedPlan = '';
document.querySelectorAll('.price-enquiry').forEach((link) => {
  link.addEventListener('click', () => {
    selectedPlan = link.dataset.plan || '';
  });
});

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const business = document.getElementById('visitorBusiness').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  const text = `Hi Nexshaly Studio! My name is ${name}.\nBusiness: ${business}\nWebsite request: ${message}${selectedPlan ? '\nPackage: ' + selectedPlan : ''}`;
  window.open('https://wa.me/917594922010?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

document.getElementById('year').textContent = new Date().getFullYear();
