let deferredPrompt;
const installButton = document.getElementById('installButton');

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .then(reg => console.log('SW зареєстрований'))
    .catch(err => console.log('SW помилка', err));
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installButton.classList.remove('hidden'); // показуємо кнопку
});

installButton.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  console.log('Встановлення:', outcome);
  deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
  installButton.classList.add('hidden'); // ховаємо після встановлення
});
