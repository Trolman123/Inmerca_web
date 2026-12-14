(() => {
  const form = document.getElementById('quoteForm');
  const button = form.querySelector('button[type="submit"]');
  const error = form.querySelector('.quote-error');
  const success = document.querySelector('.quote-success');
  const action = new URL(form.action);

  function emailFallback(data) {
    const subject = 'Cotización INMERCA — ' + data.get('service');
    const body = Array.from(form.querySelectorAll('.fg label'), label => {
      const field = label.control;
      return label.textContent + ': ' + data.get(field.name);
    }).join('\n');
    return 'mailto:' + action.pathname.slice(1) + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;

    const data = new FormData(form);
    error.hidden = true;
    button.disabled = true;
    try {
      const response = await fetch(new URL('/ajax' + action.pathname, action), {
        method: form.method,
        body: data,
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('FormSubmit HTTP ' + response.status);
      const result = await response.json();
      if (result.success !== true && result.success !== 'true') {
        throw new Error('FormSubmit did not confirm submission');
      }
      form.hidden = true;
      success.hidden = false;
      success.focus();
    } catch {
      error.hidden = false;
      location.href = emailFallback(data);
    } finally {
      button.disabled = false;
    }
  });
})();
