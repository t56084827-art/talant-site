(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const form = document.querySelector('#request-form');
  const status = document.querySelector('#form-status');
  const year = document.querySelector('#current-year');
  const intentField = form?.querySelector('[name="request_intent"]');

  if (year) year.textContent = String(new Date().getFullYear());

  document.querySelectorAll('[data-request-intent]').forEach((link) => {
    link.addEventListener('click', () => {
      if (intentField) intentField.value = link.dataset.requestIntent || 'Первичное обращение';
    });
  });

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Открыть меню');
      nav.classList.remove('is-open');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
      nav.classList.toggle('is-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const lead = Object.fromEntries(new FormData(form).entries());
      const message = [
        'Здравствуйте! Обращаюсь в TALANT по инженерному проекту.',
        `Имя: ${lead.name}`,
        `Телефон: ${lead.phone}`,
        `Направление: ${lead.scope}`,
        `Описание задачи: ${lead.message}`,
        lead.request_intent ? `Тема обращения: ${lead.request_intent}` : ''
      ].filter(Boolean).join('\\n');

      const url = `https://wa.me/77084402007?text=${encodeURIComponent(message)}`;
      const opened = window.open(url, '_blank');

      if (opened) {
        opened.opener = null;
        status.textContent = 'Открылось подготовленное сообщение. Проверьте данные и нажмите «Отправить» в WhatsApp.';
      } else {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Открыть подготовленное сообщение в WhatsApp';
        status.replaceChildren(document.createTextNode('Браузер заблокировал новое окно. '), link);
      }
    });
  }
})();