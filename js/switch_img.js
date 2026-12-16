function switch_img(orig_img, new_img, new_alt) {
  if (!orig_img.audio) {
    orig_img.audio = new Audio("/sounds/OIIA.mp3");
    orig_img.audio.loop = true;
  }

  const audio = orig_img.audio;

  if (!orig_img.dataset.original) {
    orig_img.dataset.original = orig_img.src;
    orig_img.dataset.originalAlt = orig_img.alt;
  }

  if (orig_img.src === new URL(new_img, document.baseURI).href) {
    orig_img.src = orig_img.dataset.original;
    orig_img.alt = orig_img.dataset.originalAlt;

    audio.pause();
    audio.currentTime = 0;
  } else {
    orig_img.src = new_img;
    orig_img.alt = new_alt;

    audio.pause();
    audio.currentTime = 0;
    audio.play();
  }
}
