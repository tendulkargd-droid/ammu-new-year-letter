const openButton = document.getElementById('openLetter');
openButton.addEventListener('click', () => document.getElementById('letter').scrollIntoView({behavior:'smooth'}));

const picker = document.getElementById('photoPicker');
const grid = document.getElementById('photoGrid');
const hero = document.getElementById('heroPhoto');
let photoUrls = [];
picker.addEventListener('change', () => {
  photoUrls.forEach(URL.revokeObjectURL);
  photoUrls = Array.from(picker.files || []).slice(0, 12).map(file => URL.createObjectURL(file));
  if (!photoUrls.length) return;
  hero.style.backgroundImage = 'linear-gradient(180deg,rgba(20,14,11,.25),rgba(20,14,11,.55)),url("' + photoUrls[0] + '")';
  grid.innerHTML = '';
  photoUrls.slice(0, 3).forEach((url, index) => {
    const frame = document.createElement('div');
    frame.className = 'photo-frame';
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'A memory together ' + (index + 1);
    frame.appendChild(img);
    grid.appendChild(frame);
  });
});

document.getElementById('surprise').addEventListener('click', event => {
  const message = document.getElementById('surpriseMessage');
  message.hidden = !message.hidden;
  event.currentTarget.textContent = message.hidden ? 'Tap for a little surprise ♥' : 'A little promise, just for you ♥';
});
