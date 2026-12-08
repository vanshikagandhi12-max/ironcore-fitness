
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

// Footer year
$('#year').textContent = new Date().getFullYear();

// Navbar shadow
const navbar = $('#navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

$$('#navLinks a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Active navigation
const sections = $$('main section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('#navLinks a').forEach(link => link.classList.remove('active'));
      const active = $(`#navLinks a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => observer.observe(section));

// Scroll reveal
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$('.reveal').forEach(element => revealObserver.observe(element));

// Booking date
const dateInput = $('#bDate');
dateInput.min = new Date().toLocaleDateString('en-CA');

// Validation
const validators = {
  text: value => value.trim().length >= 2 ? '' : 'Please enter at least 2 characters.',
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter a valid email address.',
  tel: value => /^[6-9]\d{9}$/.test(value.replace(/[\s-]/g, '')) ? '' : 'Enter a valid 10-digit mobile number.',
  date: value => value && value >= dateInput.min ? '' : 'Choose a valid date.',
  select: value => value ? '' : 'Please choose a time slot.',
  textarea: value => value.trim().length >= 10 ? '' : 'Message should be at least 10 characters.'
};

function validateField(input) {
  const type = input.tagName === 'SELECT' ? 'select'
    : input.tagName === 'TEXTAREA' ? 'textarea'
    : input.type;

  const message = (validators[type] || validators.text)(input.value);
  const field = input.closest('.field');

  field.classList.toggle('invalid', Boolean(message));
  $('.error', field).textContent = message;

  return !message;
}

// Modal
const modal = $('#modal');

function showModal(message) {
  $('#modalText').textContent = message;
  modal.hidden = false;
  $('#modalClose').focus();
}

function hideModal() {
  modal.hidden = true;
}

$('#modalClose').addEventListener('click', hideModal);

modal.addEventListener('click', event => {
  if (event.target === modal) hideModal();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideModal();
});

// Forms
function handleForm(form, successMessage) {
  const inputs = $$('input, select, textarea', form);

  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

form.addEventListener('submit', async event => {
    event.preventDefault();

    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) return;

    showModal(successMessage);
form.reset();
 showModal(successMessage);
form.reset();
});
}
  });
}

handleForm(
  $('#bookingForm'),
  'Thank you! Your free trial request has been received.'
);

handleForm(
  $('#contactForm'),
  'Thank you! Your message has been received.'
);
