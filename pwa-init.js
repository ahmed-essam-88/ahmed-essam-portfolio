if ('serviceWorker' in navigator) {
  const registerWorker = () => navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
    .then(reg => reg.update())
    .catch(err => console.warn('Service worker registration failed', err));
  if (document.readyState === 'complete') registerWorker();
  else addEventListener('load', registerWorker, { once: true });
}
