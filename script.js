(() => {
  const menu = document.querySelector('.nav-menu');
  const menuButton = document.querySelector('.menu-toggle');
  const languageButton = document.querySelector('.language-toggle');
  const whatsappNumber = '923357300200';

  function setLanguage(language) {
    const isUrdu = language === 'ur';
    document.documentElement.lang = isUrdu ? 'ur' : 'en';
    document.documentElement.dir = isUrdu ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-en][data-ur]').forEach((element) => {
      element.textContent = element.dataset[isUrdu ? 'ur' : 'en'];
    });

    document.querySelectorAll('[data-current-year]').forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });

    if (languageButton) {
      languageButton.textContent = isUrdu ? 'English' : 'اردو';
      languageButton.setAttribute('aria-pressed', String(isUrdu));
      languageButton.setAttribute('aria-label', isUrdu ? 'Switch language to English' : 'Switch language to Urdu');
    }

    try {
      localStorage.setItem('abro-language', isUrdu ? 'ur' : 'en');
    } catch {
      // Language switching still works when storage is unavailable.
    }
  }

  if (languageButton) {
    let preferredLanguage = 'en';
    try {
      preferredLanguage = localStorage.getItem('abro-language') || 'en';
    } catch {
      // Use English when storage is unavailable.
    }
    setLanguage(preferredLanguage);
    languageButton.addEventListener('click', () => {
      setLanguage(document.documentElement.lang === 'ur' ? 'en' : 'ur');
    });
  } else {
    document.querySelectorAll('[data-current-year]').forEach((element) => {
      element.textContent = String(new Date().getFullYear());
    });
  }

  if (menu && menuButton) {
    const closeMenu = () => {
      menu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('[aria-hidden="true"]').textContent = '☰';
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menu.classList.toggle('is-open', !isOpen);
      menuButton.querySelector('[aria-hidden="true"]').textContent = isOpen ? '☰' : '×';
    });

    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', (event) => {
      if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const callback = String(formData.get('callback') || '').trim();
      const message = String(formData.get('message') || '').trim();
      const body = [
        'Hello Abro Law Chamber,',
        `My name is ${name}.`,
        callback ? `My callback number is ${callback}.` : '',
        `Enquiry: ${message}`,
      ].filter(Boolean).join('\n');

      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
    });
  });
})();
