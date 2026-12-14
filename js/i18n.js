// Ambos documentos cargan este script con defer después de translations.js.
(() => {
  const key = 'inmerca_lang';
  const buttons = document.querySelectorAll('[data-lang]');

  function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = dict['meta.title'];
    document.querySelector('meta[name="description"]').content = dict['meta.description'];

    buttons.forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach(element => {
      element.textContent = dict[element.dataset.i18n];
    });
    // Solo las claves de marcado explícito admiten HTML del catálogo local.
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      element.innerHTML = dict[element.dataset.i18nHtml];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(input => {
      input.placeholder = dict[input.dataset.i18nPlaceholder];
    });
    document.querySelectorAll('[data-i18n-options]').forEach(select => {
      const labels = dict[select.dataset.i18nOptions];
      // Traducir en el mismo nodo conserva la selección del usuario.
      Array.from(select.options).forEach((option, index) => {
        option.textContent = labels[index];
      });
    });
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      applyLanguage(lang);
      try {
        localStorage.setItem(key, lang);
      } catch {
        // La preferencia solo durará mientras esté abierta la página.
      }
    });
  });

  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Usar el idioma del documento si el navegador bloquea el almacenamiento.
  }
  applyLanguage(saved === 'es' ? 'es' : 'en');
})();
