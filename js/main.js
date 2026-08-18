/**
 * Clínica Crezo — comportamentos da landing page.
 * Vanilla JS, sem dependências. Cada módulo é independente e
 * degrada com segurança caso o elemento correspondente não exista.
 */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------
   * Cabeçalho: sombra ao rolar
   * -------------------------------------------------- */
  const initStickyHeader = () => {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
  };

  /* --------------------------------------------------
   * Menu mobile
   * -------------------------------------------------- */
  const initMobileNav = () => {
    const toggle = document.querySelector('[data-nav-toggle]');
    const nav = document.querySelector('[data-nav]');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      toggle.querySelector('.sr-only').textContent = open
        ? 'Fechar menu de navegação'
        : 'Abrir menu de navegação';
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  };

  /* --------------------------------------------------
   * Link ativo conforme a seção visível
   * -------------------------------------------------- */
  const initScrollSpy = () => {
    const links = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  };

  /* --------------------------------------------------
   * Revelação de elementos ao entrar na viewport
   * -------------------------------------------------- */
  const initReveal = () => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transitionDelay = `${Math.min(index * 70, 280)}ms`;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px' });

    items.forEach((item) => observer.observe(item));
  };

  /* --------------------------------------------------
   * Contadores animados do hero
   * -------------------------------------------------- */
  const initCounters = () => {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    const format = (value, decimals) =>
      value.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

    const run = (el) => {
      const target = Number(el.dataset.countTo);
      const decimals = Number(el.dataset.countDecimals || 0);
      const suffix = el.dataset.countSuffix || '';

      if (prefersReducedMotion) {
        el.textContent = format(target, decimals) + suffix;
        return;
      }

      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = format(target * eased, decimals) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(run);
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    counters.forEach((counter) => observer.observe(counter));
  };

  /* --------------------------------------------------
   * Accordion acessível (FAQ)
   * -------------------------------------------------- */
  const initAccordion = () => {
    const triggers = Array.from(document.querySelectorAll('.accordion__trigger'));
    if (!triggers.length) return;

    triggers.forEach((trigger, index) => {
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (!panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';

        triggers.forEach((other) => {
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          other.setAttribute('aria-expanded', 'false');
          other.closest('.accordion__item')?.classList.remove('is-open');
          if (otherPanel) otherPanel.hidden = true;
        });

        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          trigger.closest('.accordion__item')?.classList.add('is-open');
          panel.hidden = false;
        }
      });

      trigger.addEventListener('keydown', (event) => {
        const moves = { ArrowDown: 1, ArrowUp: -1 };
        if (!(event.key in moves)) return;
        event.preventDefault();
        const next = (index + moves[event.key] + triggers.length) % triggers.length;
        triggers[next].focus();
      });
    });
  };

  /* --------------------------------------------------
   * Máscara de telefone brasileiro
   * -------------------------------------------------- */
  const initPhoneMask = () => {
    document.querySelectorAll('[data-mask="phone"]').forEach((input) => {
      input.addEventListener('input', () => {
        const digits = input.value.replace(/\D/g, '').slice(0, 11);
        if (!digits) {
          input.value = '';
          return;
        }
        const parts = [`(${digits.slice(0, 2)}`];
        if (digits.length > 2) parts.push(`) ${digits.slice(2, digits.length > 10 ? 7 : 6)}`);
        if (digits.length > (digits.length > 10 ? 7 : 6)) {
          parts.push(`-${digits.slice(digits.length > 10 ? 7 : 6)}`);
        }
        input.value = parts.join('');
      });
    });
  };

  /* --------------------------------------------------
   * Validação do formulário de agendamento
   * -------------------------------------------------- */
  const initForm = () => {
    const form = document.querySelector('[data-form]');
    if (!form) return;

    const status = form.querySelector('[data-form-status]');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const messages = {
      nome: (value) => (value.trim().length < 3 ? 'Informe seu nome completo.' : ''),
      telefone: (value) =>
        (value.replace(/\D/g, '').length < 10 ? 'Informe um telefone válido com DDD.' : ''),
      email: (value) => (value && !emailPattern.test(value) ? 'Informe um e-mail válido.' : ''),
      servico: (value) => (value ? '' : 'Selecione o tratamento desejado.'),
      consentimento: (_value, field) => (field.checked ? '' : 'É necessário autorizar o contato.'),
    };

    const validateField = (field) => {
      const validate = messages[field.name];
      if (!validate) return true;

      const message = validate(field.value, field);
      const wrapper = field.closest('.field');
      const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);

      wrapper?.classList.toggle('has-error', Boolean(message));
      field.setAttribute('aria-invalid', String(Boolean(message)));
      if (errorEl) errorEl.textContent = message;
      return !message;
    };

    form.querySelectorAll('input, select, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.field')?.classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const fields = Array.from(form.querySelectorAll('input, select, textarea'));
      const invalid = fields.filter((field) => !validateField(field));

      if (invalid.length) {
        status.textContent = 'Revise os campos destacados para enviar sua solicitação.';
        status.classList.add('is-error');
        invalid[0].focus();
        return;
      }

      // Integração real: substituir por fetch() para o endpoint da clínica.
      status.classList.remove('is-error');
      status.textContent = 'Solicitação enviada! Retornamos em até um dia útil.';
      form.reset();
      fields.forEach((field) => field.removeAttribute('aria-invalid'));
    });
  };

  /* --------------------------------------------------
   * Ano corrente no rodapé
   * -------------------------------------------------- */
  const initYear = () => {
    const el = document.querySelector('[data-year]');
    if (el) el.textContent = String(new Date().getFullYear());
  };

  const init = () => {
    initStickyHeader();
    initMobileNav();
    initScrollSpy();
    initReveal();
    initCounters();
    initAccordion();
    initPhoneMask();
    initForm();
    initYear();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
