(function () {
  // Inject CSS file
  if (!document.getElementById('kuro-overlay-css')) {
    const link = document.createElement('link');
    link.id = 'kuro-overlay-css';
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = chrome.runtime.getURL('css/index.css');
    document.head.appendChild(link);
  }

  fetch(chrome.runtime.getURL('overlay.html'))
    .then(response => response.text())
    .then(html => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const overlay = doc.body.firstChild; // or select your element specifically

      if (document.body.contains(overlay)) {
        overlay.remove();
        return;
      }

      document.body.appendChild(overlay);
    })
    .catch(err => console.error('Failed to load overlay:', err));


})()