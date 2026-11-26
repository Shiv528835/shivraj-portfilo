const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const roles = ['Frontend Developer', 'Full Stack Developer', 'Web Developer'];
const roleElement = document.getElementById('typedRole');
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const current = roles[roleIndex];
  if (deleting) {
    letterIndex--;
    roleElement.textContent = current.slice(0, letterIndex);
    if (letterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    const next = roles[roleIndex];
    letterIndex++;
    roleElement.textContent = next.slice(0, letterIndex);
    if (letterIndex >= next.length) {
      deleting = true;
      setTimeout(typeRole, 1400);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 55 : 95);
}
setTimeout(typeRole, 1600);
