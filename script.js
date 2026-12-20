const copy = document.querySelector('#copy-email');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('.email').textContent);
    copy.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.email'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = 'Email selected';
  }
  setTimeout(() => { copy.textContent = 'Copy email'; }, 3000);
});

const dialog = document.querySelector('#demo-dialog');
const image = document.querySelector('#demo-image');
const play = document.querySelector('#play-demo');
const demos = {
  autopulse: ['AutoPulse', 'Live dashboard with simulated vehicle data.'],
  gitdigest: ['GitDigest', 'Repository analytics, changelogs and offline release notes.']
};
let current;
let playing;
function playback(on) {
  playing = on;
  image.src = current + (on ? '-demo.gif' : '-poster.webp');
  play.textContent = on ? 'Stop' : 'Play';
}
for (const button of document.querySelectorAll('[data-demo]')) {
  button.addEventListener('click', () => {
    current = button.dataset.demo;
    const [title, caption] = demos[current];
    document.querySelector('#demo-title').textContent = title;
    document.querySelector('#demo-caption').textContent = caption;
    image.alt = title + ' demo. ' + caption;
    dialog.showModal();
    playback(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  });
}
play.addEventListener('click', () => playback(!playing));
document.querySelector('#close-demo').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => image.removeAttribute('src'));
