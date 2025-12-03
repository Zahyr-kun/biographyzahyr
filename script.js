// === JAVASCRIPT UNTUK WEBSITE BIOGRAPHY ===
// Kamu bebas improvisasi & menambah fungsi baru!

// === Fungsi 1: Mengubah Tema (Light <-> Dark Mode) ===
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// === Fungsi 2: Menampilkan / Menyembunyikan Foto Profil ===
function togglePhoto() {
    const img = document.querySelector('.profile-img');
    if (img.style.display === 'none') {
        img.style.display = 'block';
    } else {
        img.style.display = 'none';
    }
}

// === Fungsi 3: Menampilkan Alert Sapaan ===
function sayHello() {
    alert("Halo! Selamat datang di website Zahyr 😀");
}

// === Fungsi 4: Mengubah Warna Accent Secara Acak ===
function randomAccent() {
    const colors = ["#4CAF50", "#ff5722", "#2196F3", "#9C27B0", "#FFC107", "#FF00FF", "#111188"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    document.querySelectorAll("strong, a").forEach(el => {
        el.style.color = randomColor;
    });
    document.querySelectorAll("button").forEach(el => {
        el.style.background = randomColor;
    });
    document.querySelectorAll(".profile-img").forEach(el => {
        el.style.borderColor = randomColor;
    });
}

// === Fungsi 5: Smooth Scroll ke Setiap Section ===
function goToSection(sectionID) {
    document.getElementById(sectionID).scrollIntoView({
        behavior: "smooth"
    });
}

// === POPUP HELLO JS ===

// Tampilkan popup (bisa dipanggil dari tombol)
function showHelloPopup() {
  const popup = document.getElementById('hello-popup');
  if (!popup) return;
  popup.classList.remove('hidden');
  popup.setAttribute('aria-hidden', 'false');

  // fokus ke close button untuk aksesibilitas
  const closeBtn = document.getElementById('hello-close');
  if (closeBtn) closeBtn.focus();

  // tambahkan event listener untuk klik di backdrop agar menutup
  const backdrop = document.getElementById('hello-backdrop');
  if (backdrop) backdrop.addEventListener('click', closeHelloPopup);

  // escape key untuk menutup
  document.addEventListener('keydown', handleEscClose);
}

// Tutup popup dengan transisi (memainkan animasi popOut lalu hide)
function closeHelloPopup() {
  const popup = document.getElementById('hello-popup');
  const box = popup?.querySelector('.popup-box');
  if (!popup || !box) return;

  // mainkan animasi out (cukup gunakan CSS keyframe popOut)
  box.style.animation = 'popOut .22s forwards';
  const backdrop = document.getElementById('hello-backdrop');
  if (backdrop) backdrop.style.opacity = '0';

  // setelah animasi selesai, sembunyikan elemen
  setTimeout(() => {
    popup.classList.add('hidden');
    popup.setAttribute('aria-hidden', 'true');
    // reset inline styles agar bisa dipakai lagi
    box.style.animation = '';
    if (backdrop) backdrop.style.opacity = '';
    document.removeEventListener('keydown', handleEscClose);
  }, 240);
}

// callback tombol aksi "Sapa Kembali"
function onPopupSayHi() {
  // contoh tindakan: ganti teks, kasih efek, atau panggil fungsi lain
  alert('Hai juga! Terima kasih sudah mampir 🙂');
  // tutup popup setelah aksi
  closeHelloPopup();
}

// tutup saat esc ditekan
function handleEscClose(e) {
  if (e.key === 'Escape') closeHelloPopup();
}

// optional: replace old sayHello() alert dengan showHelloPopup()
function sayHello() {
  showHelloPopup();
}


// Stable modal behaviour: open, close, ESC, backdrop click, focus management, prevent scroll

(function () {
  const openBtn = document.getElementById('greet-open');
  const modal = document.getElementById('greet-modal');
  const panel = modal?.querySelector('.modal-panel');
  const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  let lastFocused = null;

  if (!openBtn || !modal || !panel) return; // safety

  // open modal
  function openModal() {
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scroll

    // focus first focusable inside modal (close button preferred)
    const focusable = panel.querySelectorAll(focusableSelector);
    if (focusable.length) focusable[0].focus();

    // add listeners
    document.addEventListener('keydown', onKeyDown);
  }

  // close modal
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // restore scroll

    // restore focus
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();

    document.removeEventListener('keydown', onKeyDown);
  }

  // key handler (ESC, TAB trapping)
  function onKeyDown(e) {
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    // basic focus trap: keep tab inside modal
    if (e.key === 'Tab') {
      const nodes = Array.from(panel.querySelectorAll(focusableSelector)).filter(n => !n.hasAttribute('disabled'));
      if (nodes.length === 0) { e.preventDefault(); return; }
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  // open button
  openBtn.addEventListener('click', openModal);

  // delegate clicks on elements with data-close="true" (backdrop, close buttons, Tutup)
  modal.addEventListener('click', function (evt) {
    const el = evt.target;
    if (el.matches('[data-close="true"]')) closeModal();
  });

  // example: "Sapa Kembali" action
  const greetOk = document.getElementById('greet-ok');
  if (greetOk) {
    greetOk.addEventListener('click', function () {
      // replace with any action you like
      alert('Hai juga! Terima kasih sudah mampir 🙂');
      closeModal();
    });
  }
})();
