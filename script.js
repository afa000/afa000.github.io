const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => { element.classList.add('will-reveal'); observer.observe(element); });
}
document.querySelectorAll('details').forEach(detail => detail.addEventListener('toggle', () => {
  detail.querySelector('summary span').textContent = detail.open ? '−' : '+';
}));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#copy-email').addEventListener('click', async event => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText('angelhommyflores@gmail.com');
    button.textContent = 'Copied ✓';
    document.querySelector('#copy-status').textContent = 'Email address copied.';
    setTimeout(() => { button.innerHTML = 'Copy email <span>⧉</span>'; }, 2500);
  } catch {
    document.querySelector('#copy-status').textContent = 'Select the email address to copy it.';
    button.textContent = 'Select address to copy';
  }
});
const diagram = document.querySelector('.system');
diagram.addEventListener('pointermove', event => {
  if (reducedMotion.matches || event.pointerType === 'touch') return;
  const rect = diagram.getBoundingClientRect();
  diagram.style.transform = `perspective(800px) rotateX(${-(event.clientY-rect.top-rect.height/2)/35}deg) rotateY(${(event.clientX-rect.left-rect.width/2)/35}deg)`;
});
diagram.addEventListener('pointerleave', () => { diagram.style.transform = ''; });
const dialog = document.querySelector('#demo-dialog');
const demoImage = document.querySelector('#demo-image');
const playButton = document.querySelector('#play-demo');
let activeDemo = '';
let playing = false;
function setPlayback(value) {
  playing = value;
  demoImage.src = `${activeDemo}-${value ? 'demo.gif' : 'poster.webp'}`;
  playButton.textContent = value ? 'Stop recording □' : 'Play recording ▷';
}
document.querySelectorAll('.demo-launch').forEach(button => button.addEventListener('click', () => {
  activeDemo = button.dataset.demo;
  const isAuto = activeDemo === 'autopulse';
  document.querySelector('#demo-title').textContent = isAuto ? 'AutoPulse / Product tour' : 'GitDigest / In the terminal';
  document.querySelector('#demo-caption').textContent = isAuto
    ? 'Real interface, simulated vehicle data. Captioned captures from isolated browser demos; no vehicle hardware connected.'
    : 'Repository analytics, changelogs, and offline release notes. Recorded demo from the project repository.';
  demoImage.alt = isAuto ? 'AutoPulse simulator-backed interface demonstration' : 'GitDigest terminal demonstration';
  setPlayback(false);
  dialog.showModal();
}));
playButton.addEventListener('click', () => setPlayback(!playing));
document.querySelector('#close-demo').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => setPlayback(false));
