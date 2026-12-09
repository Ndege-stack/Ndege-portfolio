const presentation = document.querySelector('#wayfarer-deck');

if (presentation) {
  window.addEventListener('message', event => {
    if (event.source !== presentation.contentWindow) return;
    const { type, height } = event.data ?? {};
    if (type !== 'wayfarer-presentation-height' || !Number.isInteger(height) || height <= 0) return;
    presentation.height = height + 2;
  });

  function requestHeight() {
    presentation.contentWindow?.postMessage('wayfarer-presentation-size-request', '*');
  }

  presentation.addEventListener('load', requestHeight);
  requestHeight();
}
