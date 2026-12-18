document.addEventListener('DOMContentLoaded', () => {
  const PASSWORD = '1629';
  const RELATIONSHIP_START = new Date(2026, 5, 16, 0, 0, 0);

  const passwordScreen = document.getElementById('passwordScreen');
  const loadingScreen = document.getElementById('loadingScreen');
  const mainWebsite = document.getElementById('mainWebsite');
  const passwordForm = document.getElementById('passwordForm');
  const passwordInput = document.getElementById('passwordInput');
  const passwordMessage = document.getElementById('passwordMessage');
  const pages = Array.from(document.querySelectorAll('.story-page'));
  const prevButton = document.getElementById('prevButton');
  const nextButton = document.getElementById('nextButton');
  const giftButton = document.getElementById('giftButton');
  const giftModal = document.getElementById('giftModal');
  const closeGift = document.getElementById('closeGift');
  const giftSticker = document.getElementById('giftSticker');
  const toast = document.getElementById('toast');
  const music = document.getElementById('backgroundMusic');
  const musicToggle = document.getElementById('musicToggle');
  const progressBar = document.getElementById('progressBar');
  const pageCounter = document.getElementById('pageCounter');
  const quizMessage = document.getElementById('quizMessage');
  const quizContinue = document.getElementById('quizContinue');

  let currentPage = 0;
  let toastTimer;

  passwordForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (passwordInput.value.trim() !== PASSWORD) {
      passwordMessage.textContent = 'Yah salah kids. Coba sekali lagi, Sayang.';
      passwordInput.classList.remove('shake');
      void passwordInput.offsetWidth;
      passwordInput.classList.add('shake');
      passwordInput.value = '';
      passwordInput.focus();
      return;
    }

    passwordMessage.textContent = '';
    passwordScreen.classList.add('hidden');
    loadingScreen.classList.remove('hidden');

    window.setTimeout(() => {
      loadingScreen.classList.add('hidden');
      mainWebsite.classList.remove('hidden');
      showPage(0, false);
      updateCounter();
      window.setInterval(updateCounter, 1000);
    }, 3000);
  });

  function showPage(index, notify = true) {
    if (index < 0 || index >= pages.length) return;

    // Stop videos on the page being left so audio never overlaps.
    pages[currentPage]?.querySelectorAll('video').forEach(video => video.pause());

    currentPage = index;
    pages.forEach((page, pageIndex) => {
      page.classList.toggle('active', pageIndex === currentPage);
    });

    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;
    nextButton.textContent = currentPage === pages.length - 1 ? 'Selesai' : 'Berikutnya →';
    pageCounter.textContent = `${String(currentPage + 1).padStart(2, '0')} / ${String(pages.length).padStart(2, '0')}`;
    progressBar.style.width = `${((currentPage + 1) / pages.length) * 100}%`;

    if (notify) showToast(getPageNotification(currentPage));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getPageNotification(index) {
    const notes = [
      'Sebuah cerita kecil, khusus untukmu.',
      'Bacalah pelan-pelan, Sayang.',
      'Semoga kita selalu saling memilih.',
      'Satu kenangan yang ingin kusimpan.',
      'Momen sederhana yang berarti.',
      'Masih banyak cerita di depan kita.',
      'Sekarang giliranmu menjawab.',
      'Sampai halaman berikutnya dalam hidup kita.'
    ];
    return notes[index] || 'Untukmu, dengan kasih.';
  }

  prevButton.addEventListener('click', () => showPage(currentPage - 1));
  nextButton.addEventListener('click', () => {
    if (currentPage < pages.length - 1) showPage(currentPage + 1);
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function updateCounter() {
    const now = new Date();
    let diff = Math.max(0, now - RELATIONSHIP_START);
    const days = Math.floor(diff / 86400000);
    diff %= 86400000;
    const hours = Math.floor(diff / 3600000);
    diff %= 3600000;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const counter = document.getElementById('relationshipCounter');
    if (!counter) return;
    counter.innerHTML = `
      <div><strong>${days}</strong><span>Hari</span></div>
      <div><strong>${String(hours).padStart(2, '0')}</strong><span>Jam</span></div>
      <div><strong>${String(minutes).padStart(2, '0')}</strong><span>Menit</span></div>
      <div><strong>${String(seconds).padStart(2, '0')}</strong><span>Detik</span></div>`;
  }

  giftButton.addEventListener('click', () => {
  const stickerNumber = currentPage + 1;

  giftSticker.src = `assets/stickers/sticker-${stickerNumber}.jpg`;
  giftModal.classList.remove('hidden');

  });
  closeGift.addEventListener('click', () => giftModal.classList.add('hidden'));
  giftModal.addEventListener('click', (event) => {
    if (event.target === giftModal) giftModal.classList.add('hidden');
  });

  document.querySelectorAll('.answer-button').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.answer-button').forEach(option => {
        option.classList.remove('selected', 'correct', 'wrong');
        option.disabled = false;
      });

      if (button.dataset.answer === 'd') {
        button.classList.add('correct');
        document.querySelectorAll('.answer-button').forEach(option => option.disabled = true);
        quizMessage.textContent = 'YEAY, SAYANG KAMU HEBATT!';
        quizContinue.classList.remove('hidden');
      } else {
        button.classList.add('wrong');
        quizMessage.textContent = 'Belum tepat, coba pilih jawaban yang paling tidak terbatas.';
      }
    });
  });

  quizContinue.addEventListener('click', () => showPage(7));

  document.getElementById('replayButton').addEventListener('click', () => {
    showPage(0);
  });

  musicToggle.addEventListener('click', async () => {
    try {
      if (music.paused) {
        await music.play();
        musicToggle.classList.add('is-playing');
        musicToggle.setAttribute('aria-label', 'Jeda musik');
      } else {
        music.pause();
        musicToggle.classList.remove('is-playing');
        musicToggle.setAttribute('aria-label', 'Putar musik');
      }
    } catch (error) {
      showToast('Musik belum tersedia. Periksa file romantic.mp3 di folder assets/music.');
    }
  });

  // Touch navigation: swipe horizontally, while ignoring video and modal interactions.
  let touchStartX = 0;
  let touchStartY = 0;
  const storyShell = document.querySelector('.story-shell');
  storyShell.addEventListener('touchstart', (event) => {
    if (event.target.closest('button, video, input')) return;
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  storyShell.addEventListener('touchend', (event) => {
    if (event.target.closest('button, video, input')) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    const deltaY = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) > 65 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      showPage(currentPage + (deltaX < 0 ? 1 : -1));
    }
  }, { passive: true });

  // Keyboard navigation for desktop users.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') giftModal.classList.add('hidden');
    if (!mainWebsite.classList.contains('hidden') && giftModal.classList.contains('hidden')) {
      if (event.key === 'ArrowRight') showPage(currentPage + 1);
      if (event.key === 'ArrowLeft') showPage(currentPage - 1);
    }
  });
});
