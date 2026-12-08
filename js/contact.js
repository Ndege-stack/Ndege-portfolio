const contactForm = document.querySelector('.cform');
const contactStatus = document.querySelector('#contact-status');
const sendButton = contactForm.querySelector('[type="submit"]');
const sendLabel = sendButton.querySelector('.send-label');
const fields = [...contactForm.querySelectorAll('input, textarea')];

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (sendButton.hasAttribute('aria-disabled')) return;

  const message = new FormData(contactForm);
  sendButton.setAttribute('aria-disabled', 'true');
  sendLabel.textContent = 'Sending…';
  contactStatus.textContent = 'Sending your message…';
  fields.forEach(field => { field.readOnly = true; });

  try {
    const response = await fetch(contactForm.action, {
      method: contactForm.method,
      body: message,
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000)
    });

    if (!response.ok) throw new Error('Form submission failed');

    contactForm.reset();
    contactStatus.textContent = 'Thanks. Your message was sent.';
  } catch {
    contactStatus.textContent = 'I couldn’t confirm your message was sent. Your text is still here. Please try again.';
  } finally {
    fields.forEach(field => { field.readOnly = false; });
    sendButton.removeAttribute('aria-disabled');
    sendLabel.textContent = 'Send message';
  }
});
