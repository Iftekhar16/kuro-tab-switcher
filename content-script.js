let overlayVisible = false;

const showOverlay = () => {
  if (overlayVisible) return;
  overlayVisible = true;

  fetch(chrome.runtime.getURL('overlay.html'))
    .then(response => response.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const overlay = doc.body.firstChild;
      overlay.id = 'kuro-tab-switcher-overlay'; // to identify later

      // inject CSS if not injected yet
      if (!document.getElementById('kuro-overlay-css')) {
        const link = document.createElement('link');
        link.id = 'kuro-overlay-css';
        link.rel = 'stylesheet';
        link.href = chrome.runtime.getURL('css/overlay.css');
        document.head.appendChild(link);
      }

      document.body.appendChild(overlay);
    });
};

const hideOverlay = () => {
  const overlay = document.getElementById('kuro-tab-switcher-overlay');
  if (overlay) {
    overlay.remove();
    overlayVisible = false;
  }
};

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.key.toLowerCase() === 'q') {
    showOverlay();
  }
});

document.addEventListener('keyup', (e) => {
  if (e.key === 'Alt') {
    hideOverlay();
  }
});
