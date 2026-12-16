(() => {
  'use strict';

  if (window.__MAGINF_LIBREDESK_LOADED__) return;
  window.__MAGINF_LIBREDESK_LOADED__ = true;

  window.LibredeskSettings = {
    baseURL: 'https://atendimento.maginf.com.br',
    inboxID: '971fcc63-b240-4185-b318-42a2ae454ce1',
  };

  const widget = document.createElement('script');
  widget.async = true;
  widget.src = 'https://atendimento.maginf.com.br/widget.js';
  document.body.appendChild(widget);

  const styles = document.createElement('style');
  styles.textContent = `
    /* Keep the external LibreDesk bubble clear of MAGI and WhatsApp. */
    body > div:has(> button[aria-label="Abrir bate-papo"]) {
      bottom: 300px !important;
      right: 20px !important;
    }

    @media (max-width: 760px) {
      body > div:has(> button[aria-label="Abrir bate-papo"]) {
        bottom: 220px !important;
        right: 16px !important;
      }
    }

    body:has(#maginf-cookie-banner:not([hidden])) > div:has(> button[aria-label="Abrir bate-papo"]) {
      bottom: 380px !important;
      right: 210px !important;
    }

    @media (max-width: 760px) {
      body:has(#maginf-cookie-banner:not([hidden])) > div:has(> button[aria-label="Abrir bate-papo"]) {
        bottom: 400px !important;
        right: 16px !important;
      }
    }
  `;
  document.head.appendChild(styles);
})();
