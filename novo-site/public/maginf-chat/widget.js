/* MAGINF | Chatwoot. Token público do canal do site; não é uma credencial de API. */
(function () {
  'use strict';

  // Pode ser incluído no layout global e na página: inicializa só uma vez.
  if (window.__maginfChatInstalled) return;
  window.__maginfChatInstalled = true;

  var baseUrl = 'https://chatwoot.maginf.com.br';
  var ready = false;
  var timeout;

  document.body.classList.add('maginf-chatwoot-active');
  var layoutStyle = document.createElement('style');
  layoutStyle.textContent = [
    '/* Keep the Chatwoot bubble clear of MAGI and WhatsApp controls. */',
    'body.maginf-chatwoot-active:not(:has(#maginf-cookie-banner:not([hidden]))) #magi-assistant-root .magi-launcher { bottom: 102px !important; }',
    '@media (max-width: 720px) { body.maginf-chatwoot-active:not(:has(#maginf-cookie-banner:not([hidden]))) #magi-assistant-root .magi-launcher { bottom: 132px !important; } }',
  ].join('\\n');
  document.head.appendChild(layoutStyle);

  function updateControls(message) {
    document.querySelectorAll('[data-maginf-open-chat]').forEach(function (button) {
      button.disabled = !ready;
    });
    document.querySelectorAll('[data-maginf-chat-status]').forEach(function (status) {
      status.textContent = message || '';
      status.hidden = !message;
    });
  }

  function failed() {
    if (!ready) updateControls('Não foi possível carregar o atendimento. Atualize a página para tentar novamente.');
  }

  function markReady() {
    if (ready || !window.$chatwoot) return;
    ready = true;
    clearTimeout(timeout);
    updateControls('');
  }

  window.addEventListener('chatwoot:ready', function () {
    markReady();
  });

  // Delegação também atende botões inseridos por navegação de uma SPA.
  document.addEventListener('click', function (event) {
    if (!(event.target instanceof Element)) return;
    var button = event.target.closest('[data-maginf-open-chat]');
    if (!button) return;
    event.preventDefault();
    if (ready && window.$chatwoot) window.$chatwoot.toggle('open');
  });

  function start() {
    window.chatwootSettings = Object.assign({}, window.chatwootSettings || {}, {
      locale: 'pt_BR',
      position: 'right',
      type: 'standard'
    });

    updateControls('Carregando atendimento…');
    var sdk = document.createElement('script');
    sdk.id = 'maginf-chatwoot-sdk';
    sdk.src = baseUrl + '/packs/js/sdk.js';
    sdk.async = true;
    sdk.onload = function () {
      if (!window.chatwootSDK) return failed();
      window.chatwootSDK.run({
        websiteToken: '3gSettVBEkLZr2mHRNdjf2iQ',
        baseUrl: baseUrl
      });
      var attempts = 0;
      var readyPoll = window.setInterval(function () {
        markReady();
        if (ready || ++attempts >= 100) window.clearInterval(readyPoll);
      }, 100);
    };
    sdk.onerror = failed;
    document.head.appendChild(sdk);
    timeout = window.setTimeout(failed, 20000);

    // Sincroniza os botões quando o framework troca o conteúdo da rota.
    // Nenhuma mensagem, cookie ou dado de contato é lido por este observador.
    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (!(node instanceof Element)) return;
          if (node.matches('[data-maginf-open-chat]')) node.disabled = !ready;
          node.querySelectorAll('[data-maginf-open-chat]').forEach(function (button) {
            button.disabled = !ready;
          });
          if (ready) {
            if (node.matches('[data-maginf-chat-status]')) node.hidden = true;
            node.querySelectorAll('[data-maginf-chat-status]').forEach(function (status) {
              status.hidden = true;
            });
          }
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
