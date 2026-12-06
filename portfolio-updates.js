const stickerPreview = document.querySelector('#sticker-preview');
const stickerPlay = stickerPreview.querySelector('.sticker-play');
const stickerImages = [...stickerPreview.querySelectorAll('[data-animated]')];
const stillImages = stickerImages.map((image) => image.getAttribute('src'));
let playing = false;

stickerPlay.hidden = false;
stickerPlay.addEventListener('click', () => {
  playing = !playing;
  stickerImages.forEach((image, index) => {
    image.src = playing ? image.dataset.animated : stillImages[index];
  });
  stickerPlay.textContent = playing ? '再生を止める' : 'スタンプを再生';
});

if (new URLSearchParams(window.location.search).get('from') === 'line') {
  const lineReturn = document.querySelector('#portfolio-line-return');
  const contactButton = document.querySelector('#contact .contact-button');
  const destination = new URL(contactButton.href);
  destination.searchParams.set('from', 'portfolio-line');
  contactButton.href = destination.href;
  lineReturn.hidden = false;
}
