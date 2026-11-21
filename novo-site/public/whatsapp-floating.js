(() => {
  'use strict';

  const WHATSAPP_NUMBER = '551146106363';
  const MESSAGE = 'Olá! Gostaria de um orçamento de suporte de TI para minha empresa em Guarulhos.';
  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  function syncCookieOffset(link) {
    const banner = document.querySelector('.maginf-cookie-banner');
    link.dataset.cookieOpen = String(Boolean(banner && !banner.hidden));
  }

  function createFloatingWhatsApp() {
    if (document.querySelector('[data-whatsapp-floating]')) return;

    const link = document.createElement('a');
    link.href = WHATSAPP_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'maginf-whatsapp-floating';
    link.dataset.whatsappFloating = 'true';
    link.dataset.trackingLocation = 'flutuante';
    link.setAttribute('aria-label', 'Abrir WhatsApp comercial da MAGINF');
    link.innerHTML = `
      <svg class="maginf-whatsapp-floating__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M16.02 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.38 1.63 6.22L3.1 28.8l6.75-1.7a12.74 12.74 0 0 0 6.17 1.58h.01c7.07 0 12.8-5.73 12.8-12.8s-5.73-12.68-12.81-12.68Zm0 23.22h-.01a10.55 10.55 0 0 1-5.38-1.47l-.39-.23-4.01 1.01 1.07-3.9-.25-.4a10.58 10.58 0 1 1 8.97 4.99Zm5.8-7.92c-.32-.16-1.89-.93-2.18-1.03-.29-.11-.5-.16-.71.16-.21.32-.81 1.03-.99 1.24-.18.21-.36.24-.68.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.15-.15.32-.36.48-.53.16-.18.21-.3.32-.5.11-.21.05-.39-.03-.55-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.66.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.51.26-.74.26-1.37.18-1.51-.08-.13-.29-.21-.61-.37Z"/>
      </svg>
      <span class="maginf-whatsapp-floating__label">WhatsApp comercial</span>
    `;

    document.body.appendChild(link);
    syncCookieOffset(link);

    const cookieObserver = new MutationObserver(() => syncCookieOffset(link));
    cookieObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['hidden', 'class'],
      subtree: true,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createFloatingWhatsApp, { once: true });
  } else {
    createFloatingWhatsApp();
  }
})();
