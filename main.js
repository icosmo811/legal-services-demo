const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.navigation');
const contactForm = document.querySelector('#contact-form');
const successMessage = document.querySelector('#success-message');
const resetFormButton = document.querySelector('#reset-form');
const cookieBanner = document.querySelector('#cookie-banner');
const matterSelect = document.querySelector('#matter');
const messageField = document.querySelector('#message');
const messageCounter = document.querySelector('#message-counter');
const submitButton = document.querySelector('#submit-form');

const formFields = [
  ...contactForm.querySelectorAll('input, select, textarea'),
];

const errorMessages = {
  name: 'Please enter your full name.',
  email: 'Please enter your email address.',
  matter: 'Please select a practice area.',
  message: 'Please briefly describe your matter.',
  consent:
    'Please confirm that you understand this is a demonstration form.',
};

const getErrorMessage = (field) => {
  if (field.validity.valueMissing) {
    return errorMessages[field.name];
  }

  if (field.validity.typeMismatch) {
    return 'Please enter a valid email address.';
  }

  if (field.validity.patternMismatch) {
    return 'Please enter an email with a complete domain, such as name@example.com.';
  }

  return '';
};

const validateField = (field) => {
  const error = document.querySelector(
    `#${field.id}-error`,
  );

  const message = getErrorMessage(field);
  const isValid = field.validity.valid;

  field.setAttribute(
    'aria-invalid',
    String(!isValid),
  );

  error.textContent = message;
  error.hidden = isValid;

  return isValid;
};

const resetValidation = () => {
  formFields.forEach((field) => {
    const error = document.querySelector(
      `#${field.id}-error`,
    );

    field.removeAttribute('aria-invalid');
    error.textContent = '';
    error.hidden = true;
  });
};

menuButton.addEventListener('click', () => {
  const isOpen =
    menuButton.getAttribute('aria-expanded') ===
    'true';

  menuButton.setAttribute(
    'aria-expanded',
    String(!isOpen),
  );

  menuButton.textContent = isOpen
    ? 'Menu'
    : 'Close';

  navigation.classList.toggle('open', !isOpen);
});

navigation
  .querySelectorAll('a')
  .forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute(
        'aria-expanded',
        'false',
      );

      menuButton.textContent = 'Menu';
      navigation.classList.remove('open');
    });
  });

document
  .querySelectorAll('[data-matter]')
  .forEach((link) => {
    link.addEventListener('click', () => {
      if (!successMessage.hidden) {
        successMessage.hidden = true;
        contactForm.hidden = false;
      }

      matterSelect.value = link.dataset.matter;
      validateField(matterSelect);

      window.setTimeout(() => {
        contactForm.elements.name.focus();
      }, 450);
    });
  });

formFields.forEach((field) => {
  const eventName = field.matches(
    'select, [type="checkbox"]',
  )
    ? 'change'
    : 'input';

  field.addEventListener(eventName, () => {
    validateField(field);
  });
});

messageField.addEventListener('input', () => {
  messageCounter.textContent =
    `${messageField.value.length} / ${messageField.maxLength}`;
});

contactForm.addEventListener(
  'submit',
  (event) => {
    event.preventDefault();

    const firstInvalidField = formFields.find(
      (field) => !validateField(field),
    );

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent =
      'Completing demonstration…';

    window.setTimeout(() => {
      contactForm.reset();
      resetValidation();

      messageCounter.textContent =
        `0 / ${messageField.maxLength}`;

      submitButton.disabled = false;
      submitButton.textContent =
        'Request a consultation →';

      contactForm.hidden = true;
      successMessage.hidden = false;
      successMessage.focus();
    }, 600);
  },
);

resetFormButton.addEventListener(
  'click',
  () => {
    successMessage.hidden = true;
    contactForm.hidden = false;

    resetValidation();
    contactForm
      .querySelector('input')
      .focus();
  },
);

if (
  !localStorage.getItem(
    'vela-north-cookie-choice',
  )
) {
  cookieBanner.hidden = false;
}

cookieBanner
  .querySelectorAll('[data-cookie]')
  .forEach((button) => {
    button.addEventListener('click', () => {
      localStorage.setItem(
        'vela-north-cookie-choice',
        button.dataset.cookie,
      );

      cookieBanner.hidden = true;
    });
  });