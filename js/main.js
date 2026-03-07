// CHARACTER COUNTER
const message = document.getElementById('message');
const charCount = document.getElementById('charCount');

if (message && charCount) {
    message.addEventListener('input', function () {
        const count = message.value.length;
        charCount.textContent = count + ' / 500 characters';
        if (count >= 450) {
            charCount.classList.remove('text-muted');
            charCount.classList.add('text-danger');
        } else {
            charCount.classList.remove('text-danger');
            charCount.classList.add('text-muted');
        }
    });
}

// FORM SUBMIT - hide form, show success message
const contactForm = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');

if (contactForm && successMsg) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        contactForm.classList.add('d-none');
        successMsg.classList.remove('d-none');
    });
}
